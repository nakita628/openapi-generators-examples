import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getConversationsKey() {
  return ['conversations'] as const
}

export function getRtcKey() {
  return ['rtc'] as const
}

export function getSpacesKey() {
  return ['spaces'] as const
}

export function getTelephonyKey() {
  return ['telephony'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getConversationsQueryKey(options?: Parameters<typeof client.conversations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations', keyArgs] as const
}

export function getConversationsQueryOptions(
  options?: Parameters<typeof client.conversations.get>[0],
) {
  return {
    queryKey: getConversationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConversations<
  TData = Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
          ReturnType<typeof getConversationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConversationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.get({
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

export function getConversationsByIdsQueryKey(
  options: Parameters<typeof client.conversations.byIds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/byIds', keyArgs] as const
}

export function getConversationsByIdsQueryOptions(
  options: Parameters<typeof client.conversations.byIds.get>[0],
) {
  return {
    queryKey: getConversationsByIdsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.byIds.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConversationsByIds<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.byIds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.byIds.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversations.byIds.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.conversations.byIds.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsByIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.conversations.byIds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConversationsByIdsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.byIds.get({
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

export function getConversationsCommunityQueryKey(
  options?: Parameters<typeof client.conversations.community.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/community', keyArgs] as const
}

export function getConversationsCommunityQueryOptions(
  options?: Parameters<typeof client.conversations.community.get>[0],
) {
  return {
    queryKey: getConversationsCommunityQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.community.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConversationsCommunity<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.community.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.community.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversations.community.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.conversations.community.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsCommunityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.community.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConversationsCommunityQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.community.get({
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

export function getPostConversationsCommunityMutationKey() {
  return ['conversations', '/conversations/community', 'POST'] as const
}

export function getPostConversationsCommunityMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.community.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.conversations.community.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.conversations.community.post>[0]
      options?: Parameters<typeof client.conversations.community.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsCommunityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.community.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsCommunity<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.community.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversations.community.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.conversations.community.post>[0]
            options?: Parameters<typeof client.conversations.community.post>[1]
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
  const mutationDefaults = getPostConversationsCommunityMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutConversationsCommunityConvIdMutationKey() {
  return ['conversations', '/conversations/community/{convId}', 'PUT'] as const
}

export function getPutConversationsCommunityConvIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.community>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations.community>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.community>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations.community>['put']>[0]
      options?: Parameters<ReturnType<typeof client.conversations.community>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversationsCommunityConvIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations
        .community(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConversationsCommunityConvId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.community>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.community>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations.community>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conversations.community>['put']>[0]
            options?: Parameters<ReturnType<typeof client.conversations.community>['put']>[1]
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
  const mutationDefaults = getPutConversationsCommunityConvIdMutationOptions<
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

export function getPostConversationsCommunityConvIdJoinMutationKey() {
  return ['conversations', '/conversations/community/{convId}/join', 'POST'] as const
}

export function getPostConversationsCommunityConvIdJoinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.community>['join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations.community>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.community>['join']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations.community>['join']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations.community>['join']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsCommunityConvIdJoinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations
        .community(toValue(params))
        .join.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsCommunityConvIdJoin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.community>['join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.community>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations.community>['join']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.conversations.community>['join']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.conversations.community>['join']['post']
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
  const mutationDefaults = getPostConversationsCommunityConvIdJoinMutationOptions<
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

export function getPostConversationsCommunityConvIdParticipantsMutationKey() {
  return ['conversations', '/conversations/community/{convId}/participants', 'POST'] as const
}

export function getPostConversationsCommunityConvIdParticipantsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations.community>['participants']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations.community>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.conversations.community>['participants']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations.community>['participants']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.conversations.community>['participants']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsCommunityConvIdParticipantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations
        .community(toValue(params))
        .participants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsCommunityConvIdParticipants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations.community>['participants']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.community>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.conversations.community>['participants']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.conversations.community>['participants']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.conversations.community>['participants']['post']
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
  const mutationDefaults = getPostConversationsCommunityConvIdParticipantsMutationOptions<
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

export function getDeleteConversationsCommunityConvIdParticipantsMutationKey() {
  return ['conversations', '/conversations/community/{convId}/participants', 'DELETE'] as const
}

export function getDeleteConversationsCommunityConvIdParticipantsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations.community>['participants']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations.community>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.conversations.community>['participants']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.conversations.community>['participants']['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.conversations.community>['participants']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsCommunityConvIdParticipantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations
        .community(toValue(params))
        .participants.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConversationsCommunityConvIdParticipants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations.community>['participants']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.community>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.conversations.community>['participants']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.conversations.community>['participants']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.conversations.community>['participants']['delete']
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
  const mutationDefaults = getDeleteConversationsCommunityConvIdParticipantsMutationOptions<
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

export function getConversationsConversationdetailsQueryKey(
  options: Parameters<typeof client.conversations.conversationdetails.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/conversationdetails', keyArgs] as const
}

export function getConversationsConversationdetailsQueryOptions(
  options: Parameters<typeof client.conversations.conversationdetails.get>[0],
) {
  return {
    queryKey: getConversationsConversationdetailsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.conversationdetails.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConversationsConversationdetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.conversationdetails.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.conversationdetails.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversations.conversationdetails.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.conversations.conversationdetails.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsConversationdetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.conversations.conversationdetails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConversationsConversationdetailsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.conversationdetails.get({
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

export function getConversationsDirectQueryKey(
  options: Parameters<typeof client.conversations.direct.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/direct', keyArgs] as const
}

export function getConversationsDirectQueryOptions(
  options: Parameters<typeof client.conversations.direct.get>[0],
) {
  return {
    queryKey: getConversationsDirectQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.direct.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConversationsDirect<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.direct.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.direct.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversations.direct.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.conversations.direct.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsDirectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.conversations.direct.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConversationsDirectQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.direct.get({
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

export function getPostConversationsDirectMutationKey() {
  return ['conversations', '/conversations/direct', 'POST'] as const
}

export function getPostConversationsDirectMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.direct.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.conversations.direct.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.conversations.direct.post>[0]
      options?: Parameters<typeof client.conversations.direct.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsDirectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.direct.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsDirect<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.direct.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversations.direct.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.conversations.direct.post>[0]
            options?: Parameters<typeof client.conversations.direct.post>[1]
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
  const mutationDefaults = getPostConversationsDirectMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConversationsFavoriteQueryKey() {
  return ['conversations', '/conversations/favorite'] as const
}

export function getConversationsFavoriteQueryOptions(
  options?: Parameters<typeof client.conversations.favorite.get>[0],
) {
  return {
    queryKey: getConversationsFavoriteQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.favorite.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConversationsFavorite<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.favorite.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.favorite.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversations.favorite.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.conversations.favorite.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsFavoriteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.favorite.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConversationsFavoriteQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.favorite.get({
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

export function getPostConversationsGroupMutationKey() {
  return ['conversations', '/conversations/group', 'POST'] as const
}

export function getPostConversationsGroupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.group.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.conversations.group.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.conversations.group.post>[0]
      options?: Parameters<typeof client.conversations.group.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.group.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.group.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversations.group.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.conversations.group.post>[0]
            options?: Parameters<typeof client.conversations.group.post>[1]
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
  const mutationDefaults = getPostConversationsGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutConversationsGroupConvIdMutationKey() {
  return ['conversations', '/conversations/group/{convId}', 'PUT'] as const
}

export function getPutConversationsGroupConvIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.group>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations.group>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.group>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations.group>['put']>[0]
      options?: Parameters<ReturnType<typeof client.conversations.group>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversationsGroupConvIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.group(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConversationsGroupConvId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.group>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.group>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations.group>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conversations.group>['put']>[0]
            options?: Parameters<ReturnType<typeof client.conversations.group>['put']>[1]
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
  const mutationDefaults = getPutConversationsGroupConvIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostConversationsGroupConvIdParticipantsMutationKey() {
  return ['conversations', '/conversations/group/{convId}/participants', 'POST'] as const
}

export function getPostConversationsGroupConvIdParticipantsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations.group>['participants']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations.group>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.group>['participants']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations.group>['participants']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations.group>['participants']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsGroupConvIdParticipantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations
        .group(toValue(params))
        .participants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsGroupConvIdParticipants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations.group>['participants']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.group>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.conversations.group>['participants']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.conversations.group>['participants']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.conversations.group>['participants']['post']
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
  const mutationDefaults = getPostConversationsGroupConvIdParticipantsMutationOptions<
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

export function getDeleteConversationsGroupConvIdParticipantsMutationKey() {
  return ['conversations', '/conversations/group/{convId}/participants', 'DELETE'] as const
}

export function getDeleteConversationsGroupConvIdParticipantsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations.group>['participants']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations.group>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.group>['participants']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations.group>['participants']['delete']>[0]
      options: Parameters<
        ReturnType<typeof client.conversations.group>['participants']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsGroupConvIdParticipantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations
        .group(toValue(params))
        .participants.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConversationsGroupConvIdParticipants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations.group>['participants']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.group>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.conversations.group>['participants']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.conversations.group>['participants']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.conversations.group>['participants']['delete']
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
  const mutationDefaults = getDeleteConversationsGroupConvIdParticipantsMutationOptions<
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

export function getConversationsLabelLabelIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.label>[0]>,
  options?: Parameters<ReturnType<typeof client.conversations.label>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/label/{labelId}', toValue(params), keyArgs] as const
}

export function getConversationsLabelLabelIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.label>[0]>,
  options?: Parameters<ReturnType<typeof client.conversations.label>['get']>[0],
) {
  return {
    queryKey: computed(() => getConversationsLabelLabelIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations
        .label(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useConversationsLabelLabelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations.label>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.label>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.label>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations.label>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations.label>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsLabelLabelIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations.label>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getConversationsLabelLabelIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations
          .label(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConversationsMessagesFlagQueryKey() {
  return ['conversations', '/conversations/messages/flag'] as const
}

export function getConversationsMessagesFlagQueryOptions(
  options?: Parameters<typeof client.conversations.messages.flag.get>[0],
) {
  return {
    queryKey: getConversationsMessagesFlagQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.messages.flag.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConversationsMessagesFlag<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.messages.flag.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.messages.flag.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversations.messages.flag.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.conversations.messages.flag.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsMessagesFlagQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.messages.flag.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConversationsMessagesFlagQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.messages.flag.get({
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

export function getConversationsMessagesItemIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.messages>[0]>,
) {
  return ['conversations', '/conversations/messages/{itemId}', toValue(params)] as const
}

export function getConversationsMessagesItemIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.conversations.messages>['get']>[0],
) {
  return {
    queryKey: computed(() => getConversationsMessagesItemIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations
        .messages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useConversationsMessagesItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsMessagesItemIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getConversationsMessagesItemIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations
          .messages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostConversationsModerateConvIdMutationKey() {
  return ['conversations', '/conversations/moderate/{convId}', 'POST'] as const
}

export function getPostConversationsModerateConvIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.moderate>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations.moderate>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.moderate>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations.moderate>['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations.moderate>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsModerateConvIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations
        .moderate(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsModerateConvId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.moderate>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.moderate>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations.moderate>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.conversations.moderate>['post']>[0]
            options?: Parameters<ReturnType<typeof client.conversations.moderate>['post']>[1]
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
  const mutationDefaults = getPostConversationsModerateConvIdMutationOptions<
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

export function getConversationsResolveinvitetokenQueryKey(
  options: Parameters<typeof client.conversations.resolveinvitetoken.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/resolveinvitetoken', keyArgs] as const
}

export function getConversationsResolveinvitetokenQueryOptions(
  options: Parameters<typeof client.conversations.resolveinvitetoken.get>[0],
) {
  return {
    queryKey: getConversationsResolveinvitetokenQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.resolveinvitetoken.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConversationsResolveinvitetoken<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.resolveinvitetoken.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.resolveinvitetoken.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversations.resolveinvitetoken.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.conversations.resolveinvitetoken.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsResolveinvitetokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.conversations.resolveinvitetoken.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConversationsResolveinvitetokenQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.resolveinvitetoken.get({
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

export function getConversationsSearchQueryKey(
  options: Parameters<typeof client.conversations.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/search', keyArgs] as const
}

export function getConversationsSearchQueryOptions(
  options: Parameters<typeof client.conversations.search.get>[0],
) {
  return {
    queryKey: getConversationsSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversations.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.conversations.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.conversations.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConversationsSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.search.get({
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

export function getPostConversationsUnmoderateConvIdMutationKey() {
  return ['conversations', '/conversations/unmoderate/{convId}', 'POST'] as const
}

export function getPostConversationsUnmoderateConvIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.unmoderate>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations.unmoderate>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.unmoderate>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations.unmoderate>['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations.unmoderate>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsUnmoderateConvIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations
        .unmoderate(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsUnmoderateConvId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.unmoderate>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.unmoderate>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations.unmoderate>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.conversations.unmoderate>['post']>[0]
            options?: Parameters<ReturnType<typeof client.conversations.unmoderate>['post']>[1]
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
  const mutationDefaults = getPostConversationsUnmoderateConvIdMutationOptions<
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

export function getConversationsConvIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
) {
  return ['conversations', '/conversations/{convId}', toValue(params)] as const
}

export function getConversationsConvIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: Parameters<ReturnType<typeof client.conversations>['get']>[0],
) {
  return {
    queryKey: computed(() => getConversationsConvIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useConversationsConvId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsConvIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getConversationsConvIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .conversations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostConversationsConvIdArchiveMutationKey() {
  return ['conversations', '/conversations/{convId}/archive', 'POST'] as const
}

export function getPostConversationsConvIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations>['archive']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['archive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConvIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsConvIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.conversations>['archive']['post']>[0]
            options?: Parameters<ReturnType<typeof client.conversations>['archive']['post']>[1]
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
  const mutationDefaults = getPostConversationsConvIdArchiveMutationOptions<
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

export function getDeleteConversationsConvIdArchiveMutationKey() {
  return ['conversations', '/conversations/{convId}/archive', 'DELETE'] as const
}

export function getDeleteConversationsConvIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations>['archive']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['archive']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsConvIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .archive.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConversationsConvIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.conversations>['archive']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.conversations>['archive']['delete']>[1]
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
  const mutationDefaults = getDeleteConversationsConvIdArchiveMutationOptions<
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

export function getConversationsConvIdConversationdetailsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
) {
  return ['conversations', '/conversations/{convId}/conversationdetails', toValue(params)] as const
}

export function getConversationsConvIdConversationdetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: Parameters<ReturnType<typeof client.conversations>['conversationdetails']['get']>[0],
) {
  return {
    queryKey: computed(() => getConversationsConvIdConversationdetailsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .conversationdetails.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useConversationsConvIdConversationdetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['conversationdetails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations>['conversationdetails']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.conversations>['conversationdetails']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.conversations>['conversationdetails']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsConvIdConversationdetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['conversationdetails']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getConversationsConvIdConversationdetailsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .conversations(toValue(params))
          .conversationdetails.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostConversationsConvIdFavoriteMutationKey() {
  return ['conversations', '/conversations/{convId}/favorite', 'POST'] as const
}

export function getPostConversationsConvIdFavoriteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['favorite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['favorite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations>['favorite']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['favorite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConvIdFavoriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .favorite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsConvIdFavorite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['favorite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['favorite']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.conversations>['favorite']['post']>[0]
            options?: Parameters<ReturnType<typeof client.conversations>['favorite']['post']>[1]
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
  const mutationDefaults = getPostConversationsConvIdFavoriteMutationOptions<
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

export function getDeleteConversationsConvIdFavoriteMutationKey() {
  return ['conversations', '/conversations/{convId}/favorite', 'DELETE'] as const
}

export function getDeleteConversationsConvIdFavoriteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['favorite']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['favorite']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations>['favorite']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['favorite']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsConvIdFavoriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .favorite.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConversationsConvIdFavorite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['favorite']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['favorite']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.conversations>['favorite']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.conversations>['favorite']['delete']>[1]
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
  const mutationDefaults = getDeleteConversationsConvIdFavoriteMutationOptions<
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

export function getConversationsConvIdItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: Parameters<ReturnType<typeof client.conversations>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/{convId}/items', toValue(params), keyArgs] as const
}

export function getConversationsConvIdItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: Parameters<ReturnType<typeof client.conversations>['items']['get']>[0],
) {
  return {
    queryKey: computed(() => getConversationsConvIdItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useConversationsConvIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['items']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsConvIdItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getConversationsConvIdItemsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .conversations(toValue(params))
          .items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostConversationsConvIdLabelMutationKey() {
  return ['conversations', '/conversations/{convId}/label', 'POST'] as const
}

export function getPostConversationsConvIdLabelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['label']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['label']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['label']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['label']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConvIdLabelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(toValue(params)).label.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsConvIdLabel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['label']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['label']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conversations>['label']['post']>[0]
            options?: Parameters<ReturnType<typeof client.conversations>['label']['post']>[1]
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
  const mutationDefaults = getPostConversationsConvIdLabelMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteConversationsConvIdLabelLabelIdMutationKey() {
  return ['conversations', '/conversations/{convId}/label/{labelId}', 'DELETE'] as const
}

export function getDeleteConversationsConvIdLabelLabelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['label']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.conversations>['label']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.conversations>['label']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.conversations>['label']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['label']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsConvIdLabelLabelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .label(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConversationsConvIdLabelLabelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['label']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.conversations>['label']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.conversations>['label']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['label']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['label']>['delete']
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
  const mutationDefaults = getDeleteConversationsConvIdLabelLabelIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConversationsConvIdMessagesMutationKey() {
  return ['conversations', '/conversations/{convId}/messages', 'POST'] as const
}

export function getPostConversationsConvIdMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['messages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConvIdMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsConvIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conversations>['messages']['post']>[0]
            options?: Parameters<ReturnType<typeof client.conversations>['messages']['post']>[1]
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
  const mutationDefaults = getPostConversationsConvIdMessagesMutationOptions<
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

export function getConversationsConvIdMessagesFlagQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
) {
  return ['conversations', '/conversations/{convId}/messages/flag', toValue(params)] as const
}

export function getConversationsConvIdMessagesFlagQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: Parameters<ReturnType<typeof client.conversations>['messages']['flag']['get']>[0],
) {
  return {
    queryKey: computed(() => getConversationsConvIdMessagesFlagQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .messages.flag.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useConversationsConvIdMessagesFlag<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['flag']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations>['messages']['flag']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['flag']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['flag']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsConvIdMessagesFlagQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['messages']['flag']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getConversationsConvIdMessagesFlagQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .conversations(toValue(params))
          .messages.flag.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutConversationsConvIdMessagesItemIdMutationKey() {
  return ['conversations', '/conversations/{convId}/messages/{itemId}', 'PUT'] as const
}

export function getPutConversationsConvIdMessagesItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.conversations>['messages']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.conversations>['messages']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['messages']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversationsConvIdMessagesItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .messages(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConversationsConvIdMessagesItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.conversations>['messages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['put']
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
  const mutationDefaults = getPutConversationsConvIdMessagesItemIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConversationsConvIdMessagesItemIdMutationKey() {
  return ['conversations', '/conversations/{convId}/messages/{itemId}', 'POST'] as const
}

export function getPostConversationsConvIdMessagesItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.conversations>['messages']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.conversations>['messages']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['messages']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConvIdMessagesItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .messages(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsConvIdMessagesItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.conversations>['messages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['post']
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
  const mutationDefaults = getPostConversationsConvIdMessagesItemIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteConversationsConvIdMessagesItemIdMutationKey() {
  return ['conversations', '/conversations/{convId}/messages/{itemId}', 'DELETE'] as const
}

export function getDeleteConversationsConvIdMessagesItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.conversations>['messages']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsConvIdMessagesItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .messages(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConversationsConvIdMessagesItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.conversations>['messages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']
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
  const mutationDefaults = getDeleteConversationsConvIdMessagesItemIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConversationsConvIdMessagesItemIdFlagMutationKey() {
  return ['conversations', '/conversations/{convId}/messages/{itemId}/flag', 'POST'] as const
}

export function getPostConversationsConvIdMessagesItemIdFlagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.conversations>['messages']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConvIdMessagesItemIdFlagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .messages(toValue(params2))
        .flag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsConvIdMessagesItemIdFlag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.conversations>['messages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']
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
  const mutationDefaults = getPostConversationsConvIdMessagesItemIdFlagMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteConversationsConvIdMessagesItemIdFlagMutationKey() {
  return ['conversations', '/conversations/{convId}/messages/{itemId}/flag', 'DELETE'] as const
}

export function getDeleteConversationsConvIdMessagesItemIdFlagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.conversations>['messages']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsConvIdMessagesItemIdFlagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .messages(toValue(params2))
        .flag.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConversationsConvIdMessagesItemIdFlag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.conversations>['messages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']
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
  const mutationDefaults = getDeleteConversationsConvIdMessagesItemIdFlagMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConversationsConvIdMessagesItemIdLikeMutationKey() {
  return ['conversations', '/conversations/{convId}/messages/{itemId}/like', 'POST'] as const
}

export function getPostConversationsConvIdMessagesItemIdLikeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.conversations>['messages']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConvIdMessagesItemIdLikeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .messages(toValue(params2))
        .like.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsConvIdMessagesItemIdLike<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.conversations>['messages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']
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
  const mutationDefaults = getPostConversationsConvIdMessagesItemIdLikeMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteConversationsConvIdMessagesItemIdLikeMutationKey() {
  return ['conversations', '/conversations/{convId}/messages/{itemId}/like', 'DELETE'] as const
}

export function getDeleteConversationsConvIdMessagesItemIdLikeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.conversations>['messages']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsConvIdMessagesItemIdLikeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .messages(toValue(params2))
        .like.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConversationsConvIdMessagesItemIdLike<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.conversations>['messages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']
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
  const mutationDefaults = getDeleteConversationsConvIdMessagesItemIdLikeMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConversationsConvIdModeratorsMutationKey() {
  return ['conversations', '/conversations/{convId}/moderators', 'POST'] as const
}

export function getPostConversationsConvIdModeratorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['moderators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['moderators']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['moderators']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['moderators']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConvIdModeratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .moderators.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsConvIdModerators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['moderators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['moderators']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conversations>['moderators']['post']>[0]
            options?: Parameters<ReturnType<typeof client.conversations>['moderators']['post']>[1]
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
  const mutationDefaults = getPostConversationsConvIdModeratorsMutationOptions<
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

export function getDeleteConversationsConvIdModeratorsMutationKey() {
  return ['conversations', '/conversations/{convId}/moderators', 'DELETE'] as const
}

export function getDeleteConversationsConvIdModeratorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['moderators']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['moderators']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['moderators']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['moderators']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsConvIdModeratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .moderators.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConversationsConvIdModerators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['moderators']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['moderators']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conversations>['moderators']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.conversations>['moderators']['delete']>[1]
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
  const mutationDefaults = getDeleteConversationsConvIdModeratorsMutationOptions<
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

export function getConversationsConvIdParticipantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options: Parameters<ReturnType<typeof client.conversations>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'conversations',
    '/conversations/{convId}/participants',
    toValue(params),
    keyArgs,
  ] as const
}

export function getConversationsConvIdParticipantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options: Parameters<ReturnType<typeof client.conversations>['participants']['get']>[0],
) {
  return {
    queryKey: computed(() => getConversationsConvIdParticipantsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .participants.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useConversationsConvIdParticipants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['participants']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['participants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['participants']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsConvIdParticipantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.conversations>['participants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getConversationsConvIdParticipantsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .conversations(toValue(params))
          .participants.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConversationsConvIdPinsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
) {
  return ['conversations', '/conversations/{convId}/pins', toValue(params)] as const
}

export function getConversationsConvIdPinsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: Parameters<ReturnType<typeof client.conversations>['pins']['get']>[0],
) {
  return {
    queryKey: computed(() => getConversationsConvIdPinsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .pins.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useConversationsConvIdPins<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['pins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['pins']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['pins']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['pins']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsConvIdPinsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['pins']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getConversationsConvIdPinsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .conversations(toValue(params))
          .pins.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostConversationsConvIdPinsItemIdMutationKey() {
  return ['conversations', '/conversations/{convId}/pins/{itemId}', 'POST'] as const
}

export function getPostConversationsConvIdPinsItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['pins']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.conversations>['pins']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.conversations>['pins']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.conversations>['pins']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.conversations>['pins']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConvIdPinsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .pins(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsConvIdPinsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['pins']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.conversations>['pins']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.conversations>['pins']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['pins']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['pins']>['post']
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
  const mutationDefaults = getPostConversationsConvIdPinsItemIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteConversationsConvIdPinsItemIdMutationKey() {
  return ['conversations', '/conversations/{convId}/pins/{itemId}', 'DELETE'] as const
}

export function getDeleteConversationsConvIdPinsItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.conversations>['pins']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsConvIdPinsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .pins(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConversationsConvIdPinsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.conversations>['pins']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']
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
  const mutationDefaults = getDeleteConversationsConvIdPinsItemIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRtcSessionsQueryKey() {
  return ['rtc', '/rtc/sessions'] as const
}

export function getRtcSessionsQueryOptions(
  options?: Parameters<typeof client.rtc.sessions.get>[0],
) {
  return {
    queryKey: getRtcSessionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rtc.sessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRtcSessions<
  TData = Extract<Awaited<ReturnType<typeof client.rtc.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rtc.sessions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rtc.sessions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rtc.sessions.get>>, { error: null }>['data'],
          ReturnType<typeof getRtcSessionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rtc.sessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRtcSessionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rtc.sessions.get({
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

export function getSpacesQueryKey(options?: Parameters<typeof client.spaces.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces', keyArgs] as const
}

export function getSpacesQueryOptions(options?: Parameters<typeof client.spaces.get>[0]) {
  return {
    queryKey: getSpacesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.spaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSpaces<
  TData = Extract<Awaited<ReturnType<typeof client.spaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.spaces.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.spaces.get>>, { error: null }>['data'],
          ReturnType<typeof getSpacesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.spaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSpacesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.spaces.get({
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

export function getPostSpacesCreateMutationKey() {
  return ['spaces', '/spaces/create', 'POST'] as const
}

export function getPostSpacesCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.spaces.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.spaces.create.post>[0]
      options?: Parameters<typeof client.spaces.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.spaces.create.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.spaces.create.post>[0]
            options?: Parameters<typeof client.spaces.create.post>[1]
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
  const mutationDefaults = getPostSpacesCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesDirectoryQueryKey(
  options: Parameters<typeof client.spaces.directory.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/directory', keyArgs] as const
}

export function getSpacesDirectoryQueryOptions(
  options: Parameters<typeof client.spaces.directory.get>[0],
) {
  return {
    queryKey: getSpacesDirectoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.spaces.directory.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesDirectory<
  TData = Extract<Awaited<ReturnType<typeof client.spaces.directory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.directory.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.spaces.directory.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.spaces.directory.get>>, { error: null }>['data'],
          ReturnType<typeof getSpacesDirectoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.spaces.directory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSpacesDirectoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.spaces.directory.get({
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

export function getSpacesExistsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces.exists>[0]>,
) {
  return ['spaces', '/spaces/exists/{name}', toValue(params)] as const
}

export function getSpacesExistsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces.exists>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces.exists>['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesExistsNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.spaces
        .exists(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesExistsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces.exists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.exists>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces.exists>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces.exists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces.exists>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesExistsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces.exists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesExistsNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.spaces
          .exists(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSpacesFlagItemIdMutationKey() {
  return ['spaces', '/spaces/flag/{itemId}', 'PUT'] as const
}

export function getPutSpacesFlagItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.flag>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces.flag>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces.flag>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.spaces.flag>['put']>[0]
      options?: Parameters<ReturnType<typeof client.spaces.flag>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesFlagItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces.flag(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSpacesFlagItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.flag>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces.flag>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces.flag>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.spaces.flag>['put']>[0]
            options?: Parameters<ReturnType<typeof client.spaces.flag>['put']>[1]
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
  const mutationDefaults = getPutSpacesFlagItemIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesFlaggedQueryKey(options: Parameters<typeof client.spaces.flagged.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/flagged', keyArgs] as const
}

export function getSpacesFlaggedQueryOptions(
  options: Parameters<typeof client.spaces.flagged.get>[0],
) {
  return {
    queryKey: getSpacesFlaggedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.spaces.flagged.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesFlagged<
  TData = Extract<Awaited<ReturnType<typeof client.spaces.flagged.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.flagged.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.spaces.flagged.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.spaces.flagged.get>>, { error: null }>['data'],
          ReturnType<typeof getSpacesFlaggedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.spaces.flagged.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSpacesFlaggedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.spaces.flagged.get({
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

export function getSpacesIdsQueryKey(options: Parameters<typeof client.spaces.ids.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/ids', keyArgs] as const
}

export function getSpacesIdsQueryOptions(options: Parameters<typeof client.spaces.ids.get>[0]) {
  return {
    queryKey: getSpacesIdsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.spaces.ids.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIds<
  TData = Extract<Awaited<ReturnType<typeof client.spaces.ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.ids.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.spaces.ids.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.spaces.ids.get>>, { error: null }>['data'],
          ReturnType<typeof getSpacesIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.spaces.ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSpacesIdsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.spaces.ids.get({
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

export function getDeleteSpacesItemItemIdMutationKey() {
  return ['spaces', '/spaces/item/{itemId}', 'DELETE'] as const
}

export function getDeleteSpacesItemItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.item>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces.item>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces.item>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.spaces.item>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.spaces.item>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesItemItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces.item(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSpacesItemItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.item>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces.item>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces.item>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.spaces.item>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.spaces.item>['delete']>[1]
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
  const mutationDefaults = getDeleteSpacesItemItemIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSpacesLikeItemIdMutationKey() {
  return ['spaces', '/spaces/like/{itemId}', 'PUT'] as const
}

export function getPutSpacesLikeItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.like>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces.like>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces.like>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.spaces.like>['put']>[0]
      options?: Parameters<ReturnType<typeof client.spaces.like>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesLikeItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces.like(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSpacesLikeItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.like>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces.like>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces.like>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.spaces.like>['put']>[0]
            options?: Parameters<ReturnType<typeof client.spaces.like>['put']>[1]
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
  const mutationDefaults = getPutSpacesLikeItemIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesLikesItemIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces.likes>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces.likes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/likes/{itemId}', toValue(params), keyArgs] as const
}

export function getSpacesLikesItemIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces.likes>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces.likes>['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesLikesItemIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.spaces
        .likes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesLikesItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces.likes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.likes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces.likes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces.likes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces.likes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesLikesItemIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces.likes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesLikesItemIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.spaces
          .likes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSpacesSearchAddRecentMutationKey() {
  return ['spaces', '/spaces/search/add/recent', 'PUT'] as const
}

export function getPutSpacesSearchAddRecentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.search.add.recent.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.spaces.search.add.recent.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.spaces.search.add.recent.put>[0]
      options?: Parameters<typeof client.spaces.search.add.recent.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesSearchAddRecentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces.search.add.recent.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSpacesSearchAddRecent<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.search.add.recent.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.spaces.search.add.recent.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.spaces.search.add.recent.put>[0]
            options?: Parameters<typeof client.spaces.search.add.recent.put>[1]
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
  const mutationDefaults = getPutSpacesSearchAddRecentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSpacesSearchCancelSearchIdMutationKey() {
  return ['spaces', '/spaces/search/cancel/{searchId}', 'PUT'] as const
}

export function getPutSpacesSearchCancelSearchIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.search.cancel>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces.search.cancel>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces.search.cancel>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.spaces.search.cancel>['put']>[0]
      options?: Parameters<ReturnType<typeof client.spaces.search.cancel>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesSearchCancelSearchIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces.search.cancel(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSpacesSearchCancelSearchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.search.cancel>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces.search.cancel>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces.search.cancel>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.spaces.search.cancel>['put']>[0]
            options?: Parameters<ReturnType<typeof client.spaces.search.cancel>['put']>[1]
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
  const mutationDefaults = getPutSpacesSearchCancelSearchIdMutationOptions<TError, TOnMutateResult>(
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

export function getSpacesSearchRecentQueryKey() {
  return ['spaces', '/spaces/search/recent'] as const
}

export function getSpacesSearchRecentQueryOptions(
  options?: Parameters<typeof client.spaces.search.recent.get>[0],
) {
  return {
    queryKey: getSpacesSearchRecentQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.spaces.search.recent.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSearchRecent<
  TData = Extract<
    Awaited<ReturnType<typeof client.spaces.search.recent.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.search.recent.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.spaces.search.recent.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.spaces.search.recent.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSearchRecentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.spaces.search.recent.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSpacesSearchRecentQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.spaces.search.recent.get({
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

export function getSpacesSearchStartBasicQueryKey(
  options: Parameters<typeof client.spaces.search.startBasic.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/search/startBasic', keyArgs] as const
}

export function getSpacesSearchStartBasicQueryOptions(
  options: Parameters<typeof client.spaces.search.startBasic.get>[0],
) {
  return {
    queryKey: getSpacesSearchStartBasicQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.spaces.search.startBasic.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSearchStartBasic<
  TData = Extract<
    Awaited<ReturnType<typeof client.spaces.search.startBasic.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.search.startBasic.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.spaces.search.startBasic.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.spaces.search.startBasic.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSearchStartBasicQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.spaces.search.startBasic.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSpacesSearchStartBasicQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.spaces.search.startBasic.get({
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

export function getSpacesSearchStartDetailedQueryKey(
  options: Parameters<typeof client.spaces.search.startDetailed.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/search/startDetailed', keyArgs] as const
}

export function getSpacesSearchStartDetailedQueryOptions(
  options: Parameters<typeof client.spaces.search.startDetailed.get>[0],
) {
  return {
    queryKey: getSpacesSearchStartDetailedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.spaces.search.startDetailed.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSearchStartDetailed<
  TData = Extract<
    Awaited<ReturnType<typeof client.spaces.search.startDetailed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.spaces.search.startDetailed.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.spaces.search.startDetailed.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.spaces.search.startDetailed.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSearchStartDetailedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.spaces.search.startDetailed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSpacesSearchStartDetailedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.spaces.search.startDetailed.get({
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

export function getPutSpacesTopicTopicIdUpdateTagsMutationKey() {
  return ['spaces', '/spaces/topic/{topicId}/updateTags', 'PUT'] as const
}

export function getPutSpacesTopicTopicIdUpdateTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.topic>['updateTags']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces.topic>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces.topic>['updateTags']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces.topic>['updateTags']['put']>[0]
      options?: Parameters<ReturnType<typeof client.spaces.topic>['updateTags']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesTopicTopicIdUpdateTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces
        .topic(toValue(params))
        .updateTags.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSpacesTopicTopicIdUpdateTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.topic>['updateTags']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces.topic>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces.topic>['updateTags']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.spaces.topic>['updateTags']['put']>[0]
            options?: Parameters<ReturnType<typeof client.spaces.topic>['updateTags']['put']>[1]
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
  const mutationDefaults = getPutSpacesTopicTopicIdUpdateTagsMutationOptions<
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

export function getPutSpacesUnflagItemIdMutationKey() {
  return ['spaces', '/spaces/unflag/{itemId}', 'PUT'] as const
}

export function getPutSpacesUnflagItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.unflag>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces.unflag>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces.unflag>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.spaces.unflag>['put']>[0]
      options?: Parameters<ReturnType<typeof client.spaces.unflag>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesUnflagItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces.unflag(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSpacesUnflagItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.unflag>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces.unflag>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces.unflag>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.spaces.unflag>['put']>[0]
            options?: Parameters<ReturnType<typeof client.spaces.unflag>['put']>[1]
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
  const mutationDefaults = getPutSpacesUnflagItemIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSpacesUnlikeItemIdMutationKey() {
  return ['spaces', '/spaces/unlike/{itemId}', 'PUT'] as const
}

export function getPutSpacesUnlikeItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.unlike>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces.unlike>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces.unlike>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.spaces.unlike>['put']>[0]
      options?: Parameters<ReturnType<typeof client.spaces.unlike>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesUnlikeItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces.unlike(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSpacesUnlikeItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.unlike>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces.unlike>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces.unlike>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.spaces.unlike>['put']>[0]
            options?: Parameters<ReturnType<typeof client.spaces.unlike>['put']>[1]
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
  const mutationDefaults = getPutSpacesUnlikeItemIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSpacesIdMutationKey() {
  return ['spaces', '/spaces/{id}', 'PUT'] as const
}

export function getPutSpacesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.spaces>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['put']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSpacesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.spaces>['put']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['put']>[1]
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
  const mutationDefaults = getPutSpacesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesIdMutationKey() {
  return ['spaces', '/spaces/{id}', 'DELETE'] as const
}

export function getDeleteSpacesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.spaces>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSpacesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.spaces>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['delete']>[1]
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
  const mutationDefaults = getDeleteSpacesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSpacesIdJoinMutationKey() {
  return ['spaces', '/spaces/{id}/join', 'POST'] as const
}

export function getPostSpacesIdJoinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['join']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.spaces>['join']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['join']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdJoinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(toValue(params)).join.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesIdJoin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['join']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.spaces>['join']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['join']['post']>[1]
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
  const mutationDefaults = getPostSpacesIdJoinMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSpacesIdLabelsAssignMutationKey() {
  return ['spaces', '/spaces/{id}/labels/assign', 'POST'] as const
}

export function getPostSpacesIdLabelsAssignMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['labels']['assign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['labels']['assign']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['labels']['assign']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['labels']['assign']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdLabelsAssignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(toValue(params)).labels.assign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesIdLabelsAssign<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['labels']['assign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['labels']['assign']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.spaces>['labels']['assign']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['labels']['assign']['post']>[1]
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
  const mutationDefaults = getPostSpacesIdLabelsAssignMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSpacesIdLabelsUnassignMutationKey() {
  return ['spaces', '/spaces/{id}/labels/unassign', 'DELETE'] as const
}

export function getDeleteSpacesIdLabelsUnassignMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['labels']['unassign']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['labels']['unassign']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['labels']['unassign']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['labels']['unassign']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesIdLabelsUnassignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .labels.unassign.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSpacesIdLabelsUnassign<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['labels']['unassign']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['labels']['unassign']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.spaces>['labels']['unassign']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.spaces>['labels']['unassign']['delete']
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
  const mutationDefaults = getDeleteSpacesIdLabelsUnassignMutationOptions<TError, TOnMutateResult>(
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

export function getPostSpacesIdLeaveMutationKey() {
  return ['spaces', '/spaces/{id}/leave', 'POST'] as const
}

export function getPostSpacesIdLeaveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['leave']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.spaces>['leave']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['leave']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdLeaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(toValue(params)).leave.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesIdLeave<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['leave']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.spaces>['leave']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['leave']['post']>[1]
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
  const mutationDefaults = getPostSpacesIdLeaveMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSpacesIdParticipantMutationKey() {
  return ['spaces', '/spaces/{id}/participant', 'POST'] as const
}

export function getPostSpacesIdParticipantMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['participant']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['participant']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdParticipantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(toValue(params)).participant.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesIdParticipant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.spaces>['participant']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['participant']['post']>[1]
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
  const mutationDefaults = getPostSpacesIdParticipantMutationOptions<TError, TOnMutateResult>(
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

export function getPostSpacesIdParticipantRemoveMutationKey() {
  return ['spaces', '/spaces/{id}/participant/remove', 'POST'] as const
}

export function getPostSpacesIdParticipantRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['participant']['remove']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['participant']['remove']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdParticipantRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .participant.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesIdParticipantRemove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['remove']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.spaces>['participant']['remove']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.spaces>['participant']['remove']['post']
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
  const mutationDefaults = getPostSpacesIdParticipantRemoveMutationOptions<TError, TOnMutateResult>(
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

export function getSpacesIdParticipantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options: Parameters<ReturnType<typeof client.spaces>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/participants', toValue(params), keyArgs] as const
}

export function getSpacesIdParticipantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options: Parameters<ReturnType<typeof client.spaces>['participants']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdParticipantsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .participants.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdParticipants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdParticipantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.spaces>['participants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdParticipantsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .participants.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesIdParticipantsPendingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['participants']['pending']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/participants/pending', toValue(params), keyArgs] as const
}

export function getSpacesIdParticipantsPendingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['participants']['pending']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdParticipantsPendingQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .participants.pending.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdParticipantsPending<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['pending']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['participants']['pending']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['pending']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['pending']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdParticipantsPendingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['participants']['pending']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdParticipantsPendingQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .participants.pending.get({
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

export function getSpacesIdPinnedTopicsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
) {
  return ['spaces', '/spaces/{id}/pinnedTopics', toValue(params)] as const
}

export function getSpacesIdPinnedTopicsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['pinnedTopics']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdPinnedTopicsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .pinnedTopics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdPinnedTopics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['pinnedTopics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['pinnedTopics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['pinnedTopics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['pinnedTopics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdPinnedTopicsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['pinnedTopics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdPinnedTopicsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .pinnedTopics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesIdSearchParticipantsToAddQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options: Parameters<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/searchParticipantsToAdd', toValue(params), keyArgs] as const
}

export function getSpacesIdSearchParticipantsToAddQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options: Parameters<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdSearchParticipantsToAddQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .searchParticipantsToAdd.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdSearchParticipantsToAdd<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdSearchParticipantsToAddQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdSearchParticipantsToAddQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .searchParticipantsToAdd.get({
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

export function getSpacesIdSearchSpaceParticipantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options: Parameters<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/searchSpaceParticipants', toValue(params), keyArgs] as const
}

export function getSpacesIdSearchSpaceParticipantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options: Parameters<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdSearchSpaceParticipantsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .searchSpaceParticipants.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdSearchSpaceParticipants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdSearchSpaceParticipantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdSearchSpaceParticipantsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .searchSpaceParticipants.get({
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

export function getPutSpacesIdUpdateTimestampMutationKey() {
  return ['spaces', '/spaces/{id}/updateTimestamp', 'PUT'] as const
}

export function getPutSpacesIdUpdateTimestampMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['updateTimestamp']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['updateTimestamp']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['updateTimestamp']['put']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['updateTimestamp']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesIdUpdateTimestampMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .updateTimestamp.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSpacesIdUpdateTimestamp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['updateTimestamp']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['updateTimestamp']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.spaces>['updateTimestamp']['put']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['updateTimestamp']['put']>[1]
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
  const mutationDefaults = getPutSpacesIdUpdateTimestampMutationOptions<TError, TOnMutateResult>(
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

export function getPutSpacesSpaceIdParticipantMutationKey() {
  return ['spaces', '/spaces/{spaceId}/participant', 'PUT'] as const
}

export function getPutSpacesSpaceIdParticipantMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['participant']['put']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['participant']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesSpaceIdParticipantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(toValue(params)).participant.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSpacesSpaceIdParticipant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.spaces>['participant']['put']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['participant']['put']>[1]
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
  const mutationDefaults = getPutSpacesSpaceIdParticipantMutationOptions<TError, TOnMutateResult>(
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

export function getSpacesSpaceIdParticipantImportIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
) {
  return ['spaces', '/spaces/{spaceId}/participant/import/', toValue(params)] as const
}

export function getSpacesSpaceIdParticipantImportIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['participant']['import']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdParticipantImportIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .participant.import.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdParticipantImportIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['import']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['import']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['import']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['import']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdParticipantImportIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['participant']['import']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdParticipantImportIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .participant.import.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdParticipantRequestMutationKey() {
  return ['spaces', '/spaces/{spaceId}/participant/request', 'POST'] as const
}

export function getPostSpacesSpaceIdParticipantRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['participant']['request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['request']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['participant']['request']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['participant']['request']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdParticipantRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .participant.request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdParticipantRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['participant']['request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['request']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.spaces>['participant']['request']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.spaces>['participant']['request']['post']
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
  const mutationDefaults = getPostSpacesSpaceIdParticipantRequestMutationOptions<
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

export function getPostSpacesSpaceIdParticipantParticipantIdDenyMutationKey() {
  return ['spaces', '/spaces/{spaceId}/participant/{participantId}/deny', 'POST'] as const
}

export function getPostSpacesSpaceIdParticipantParticipantIdDenyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['participant']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdParticipantParticipantIdDenyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .participant(toValue(params2))
        .deny.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdParticipantParticipantIdDeny<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['participant']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']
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
  const mutationDefaults = getPostSpacesSpaceIdParticipantParticipantIdDenyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdParticipantParticipantIdGrantMutationKey() {
  return ['spaces', '/spaces/{spaceId}/participant/{participantId}/grant', 'POST'] as const
}

export function getPostSpacesSpaceIdParticipantParticipantIdGrantMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['participant']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdParticipantParticipantIdGrantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .participant(toValue(params2))
        .grant.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdParticipantParticipantIdGrant<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['participant']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']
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
  const mutationDefaults = getPostSpacesSpaceIdParticipantParticipantIdGrantMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdTopicMutationKey() {
  return ['spaces', '/spaces/{spaceId}/topic', 'POST'] as const
}

export function getPostSpacesSpaceIdTopicMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['topic']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['topic']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['topic']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['topic']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdTopicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(toValue(params)).topic.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdTopic<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['topic']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['topic']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.spaces>['topic']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['topic']['post']>[1]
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
  const mutationDefaults = getPostSpacesSpaceIdTopicMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdTopicTopicIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['topic']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/topic/{topicId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSpacesSpaceIdTopicTopicIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['topic']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdTopicTopicIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .topic(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdTopicTopicId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['topic']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdTopicTopicIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdTopicTopicIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .topic(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSpacesSpaceIdTopicTopicIdMutationKey() {
  return ['spaces', '/spaces/{spaceId}/topic/{topicId}', 'PUT'] as const
}

export function getPutSpacesSpaceIdTopicTopicIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['topic']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesSpaceIdTopicTopicIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .topic(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSpacesSpaceIdTopicTopicId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['topic']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>[1]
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
  const mutationDefaults = getPutSpacesSpaceIdTopicTopicIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getSpacesSpaceIdTopicTopicIdReplyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['topic']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/topic/{topicId}/reply',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSpacesSpaceIdTopicTopicIdReplyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['topic']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdTopicTopicIdReplyQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .topic(toValue(params2))
        .reply.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdTopicTopicIdReply<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['topic']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdTopicTopicIdReplyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdTopicTopicIdReplyQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .topic(toValue(params2))
          .reply.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdTopicTopicIdReplyMutationKey() {
  return ['spaces', '/spaces/{spaceId}/topic/{topicId}/reply', 'POST'] as const
}

export function getPostSpacesSpaceIdTopicTopicIdReplyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['topic']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdTopicTopicIdReplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .topic(toValue(params2))
        .reply.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdTopicTopicIdReply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['topic']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']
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
  const mutationDefaults = getPostSpacesSpaceIdTopicTopicIdReplyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSpacesSpaceIdTopicTopicIdReplyReplyIdMutationKey() {
  return ['spaces', '/spaces/{spaceId}/topic/{topicId}/reply/{replyId}', 'PUT'] as const
}

export function getPutSpacesSpaceIdTopicTopicIdReplyReplyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['topic']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesSpaceIdTopicTopicIdReplyReplyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .topic(toValue(params2))
        .reply(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSpacesSpaceIdTopicTopicIdReplyReplyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['topic']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']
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
  const mutationDefaults = getPutSpacesSpaceIdTopicTopicIdReplyReplyIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdTopicsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options: Parameters<ReturnType<typeof client.spaces>['topics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/topics', toValue(params), keyArgs] as const
}

export function getSpacesSpaceIdTopicsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options: Parameters<ReturnType<typeof client.spaces>['topics']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdTopicsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .topics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdTopics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['topics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['topics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['topics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdTopicsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.spaces>['topics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdTopicsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .topics.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSpacesSpaceIdWelcomeboxContentMutationKey() {
  return ['spaces', '/spaces/{spaceId}/welcomebox/{content}', 'PUT'] as const
}

export function getPutSpacesSpaceIdWelcomeboxContentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['welcomebox']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesSpaceIdWelcomeboxContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .welcomebox(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSpacesSpaceIdWelcomeboxContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['welcomebox']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']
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
  const mutationDefaults = getPutSpacesSpaceIdWelcomeboxContentMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSpacesTopicIdPinMutationKey() {
  return ['spaces', '/spaces/{topicId}/pin', 'PUT'] as const
}

export function getPutSpacesTopicIdPinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['pin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['pin']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['pin']['put']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['pin']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesTopicIdPinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(toValue(params)).pin.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSpacesTopicIdPin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['pin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['pin']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.spaces>['pin']['put']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['pin']['put']>[1]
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
  const mutationDefaults = getPutSpacesTopicIdPinMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSpacesTopicIdUnpinMutationKey() {
  return ['spaces', '/spaces/{topicId}/unpin', 'PUT'] as const
}

export function getPutSpacesTopicIdUnpinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['unpin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['unpin']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.spaces>['unpin']['put']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['unpin']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesTopicIdUnpinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(toValue(params)).unpin.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSpacesTopicIdUnpin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['unpin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['unpin']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.spaces>['unpin']['put']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['unpin']['put']>[1]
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
  const mutationDefaults = getPutSpacesTopicIdUnpinMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTelephonyDeviceInfosQueryKey() {
  return ['telephony', '/telephony/deviceInfos'] as const
}

export function getTelephonyDeviceInfosQueryOptions(
  options?: Parameters<typeof client.telephony.deviceInfos.get>[0],
) {
  return {
    queryKey: getTelephonyDeviceInfosQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.telephony.deviceInfos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTelephonyDeviceInfos<
  TData = Extract<
    Awaited<ReturnType<typeof client.telephony.deviceInfos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.telephony.deviceInfos.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.telephony.deviceInfos.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.telephony.deviceInfos.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTelephonyDeviceInfosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.telephony.deviceInfos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTelephonyDeviceInfosQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.telephony.deviceInfos.get({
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

export function getTelephonyTelephonyConversationIdQueryKey() {
  return ['telephony', '/telephony/telephonyConversationId'] as const
}

export function getTelephonyTelephonyConversationIdQueryOptions(
  options?: Parameters<typeof client.telephony.telephonyConversationId.get>[0],
) {
  return {
    queryKey: getTelephonyTelephonyConversationIdQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.telephony.telephonyConversationId.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTelephonyTelephonyConversationId<
  TData = Extract<
    Awaited<ReturnType<typeof client.telephony.telephonyConversationId.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.telephony.telephonyConversationId.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.telephony.telephonyConversationId.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.telephony.telephonyConversationId.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTelephonyTelephonyConversationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.telephony.telephonyConversationId.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTelephonyTelephonyConversationIdQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.telephony.telephonyConversationId.get({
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

export function getTelephonyTelephonyConversationIdJournalQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.telephony>[0]>,
  options?: Parameters<ReturnType<typeof client.telephony>['journal']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'telephony',
    '/telephony/{telephonyConversationId}/journal',
    toValue(params),
    keyArgs,
  ] as const
}

export function getTelephonyTelephonyConversationIdJournalQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.telephony>[0]>,
  options?: Parameters<ReturnType<typeof client.telephony>['journal']['get']>[0],
) {
  return {
    queryKey: computed(() => getTelephonyTelephonyConversationIdJournalQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .telephony(toValue(params))
        .journal.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTelephonyTelephonyConversationIdJournal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.telephony>['journal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telephony>['journal']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.telephony>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.telephony>['journal']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.telephony>['journal']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTelephonyTelephonyConversationIdJournalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.telephony>['journal']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTelephonyTelephonyConversationIdJournalQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .telephony(toValue(params))
          .journal.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersQueryKey(options: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions(options: Parameters<typeof client.users.get>[0]) {
  return {
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.get({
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

export function getUsersLabelsQueryKey() {
  return ['users', '/users/labels'] as const
}

export function getUsersLabelsQueryOptions(
  options?: Parameters<typeof client.users.labels.get>[0],
) {
  return {
    queryKey: getUsersLabelsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersLabels<
  TData = Extract<Awaited<ReturnType<typeof client.users.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.labels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.labels.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.labels.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersLabelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.labels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersLabelsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.labels.get({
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

export function getPostUsersLabelsMutationKey() {
  return ['users', '/users/labels', 'POST'] as const
}

export function getPostUsersLabelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.labels.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.labels.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.labels.post>[0]
      options?: Parameters<typeof client.users.labels.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersLabels<
  TError = Exclude<Awaited<ReturnType<typeof client.users.labels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.labels.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.labels.post>[0]
            options?: Parameters<typeof client.users.labels.post>[1]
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
  const mutationDefaults = getPostUsersLabelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersLabelsLabelIdMutationKey() {
  return ['users', '/users/labels/{labelId}', 'DELETE'] as const
}

export function getDeleteUsersLabelsLabelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.labels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users.labels>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users.labels>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users.labels>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users.labels>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersLabelsLabelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.labels(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersLabelsLabelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.labels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users.labels>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users.labels>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.users.labels>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users.labels>['delete']>[1]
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
  const mutationDefaults = getDeleteUsersLabelsLabelIdMutationOptions<TError, TOnMutateResult>(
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

export function getUsersListQueryKey(options: Parameters<typeof client.users.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/list', keyArgs] as const
}

export function getUsersListQueryOptions(options: Parameters<typeof client.users.list.get>[0]) {
  return {
    queryKey: getUsersListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersList<
  TData = Extract<Awaited<ReturnType<typeof client.users.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.list.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.list.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.list.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.list.get({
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

export function getUsersPresenceQueryKey(options: Parameters<typeof client.users.presence.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/presence', keyArgs] as const
}

export function getUsersPresenceQueryOptions(
  options: Parameters<typeof client.users.presence.get>[0],
) {
  return {
    queryKey: getUsersPresenceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.presence.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersPresence<
  TData = Extract<Awaited<ReturnType<typeof client.users.presence.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.presence.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.presence.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.presence.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersPresenceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.presence.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersPresenceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.presence.get({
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

export function getPutUsersPresenceMutationKey() {
  return ['users', '/users/presence', 'PUT'] as const
}

export function getPutUsersPresenceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.presence.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.presence.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.presence.put>[0]
      options?: Parameters<typeof client.users.presence.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersPresenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.presence.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersPresence<
  TError = Exclude<Awaited<ReturnType<typeof client.users.presence.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.presence.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.presence.put>[0]
            options?: Parameters<typeof client.users.presence.put>[1]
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
  const mutationDefaults = getPutUsersPresenceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersProfileQueryKey() {
  return ['users', '/users/profile'] as const
}

export function getUsersProfileQueryOptions(
  options?: Parameters<typeof client.users.profile.get>[0],
) {
  return {
    queryKey: getUsersProfileQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersProfile<
  TData = Extract<Awaited<ReturnType<typeof client.users.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.profile.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.profile.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersProfileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersProfileQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.profile.get({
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

export function getPutUsersProfileMutationKey() {
  return ['users', '/users/profile', 'PUT'] as const
}

export function getPutUsersProfileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.profile.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.profile.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.profile.put>[0]
      options?: Parameters<typeof client.users.profile.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.profile.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.users.profile.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.profile.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.profile.put>[0]
            options?: Parameters<typeof client.users.profile.put>[1]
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
  const mutationDefaults = getPutUsersProfileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersSupportinfoQueryKey() {
  return ['users', '/users/supportinfo'] as const
}

export function getUsersSupportinfoQueryOptions(
  options?: Parameters<typeof client.users.supportinfo.get>[0],
) {
  return {
    queryKey: getUsersSupportinfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.supportinfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersSupportinfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.supportinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.supportinfo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.supportinfo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.users.supportinfo.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersSupportinfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.supportinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersSupportinfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.supportinfo.get({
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

export function getUsersEmailAddressGetUserByEmailQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['getUserByEmail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{emailAddress}/getUserByEmail', toValue(params), keyArgs] as const
}

export function getUsersEmailAddressGetUserByEmailQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['getUserByEmail']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersEmailAddressGetUserByEmailQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .getUserByEmail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersEmailAddressGetUserByEmail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['getUserByEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['getUserByEmail']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['getUserByEmail']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['getUserByEmail']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersEmailAddressGetUserByEmailQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['getUserByEmail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersEmailAddressGetUserByEmailQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .getUserByEmail.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return ['users', '/users/{id}', toValue(params)] as const
}

export function getUsersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdPresenceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{id}/presence', toValue(params)] as const
}

export function getUsersIdPresenceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['presence']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdPresenceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .presence.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersIdPresence<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdPresenceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdPresenceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .presence.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWebhooksQueryKey() {
  return ['webhooks', '/webhooks'] as const
}

export function getWebhooksQueryOptions(options?: Parameters<typeof client.webhooks.get>[0]) {
  return {
    queryKey: getWebhooksQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
          ReturnType<typeof getWebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebhooksQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.webhooks.get({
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

export function getPostWebhooksMutationKey() {
  return ['webhooks', '/webhooks', 'POST'] as const
}

export function getPostWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.post>[0]
      options?: Parameters<typeof client.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.webhooks.post>[0]
            options?: Parameters<typeof client.webhooks.post>[1]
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
  const mutationDefaults = getPostWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWebhooksMutationKey() {
  return ['webhooks', '/webhooks', 'DELETE'] as const
}

export function getDeleteWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.webhooks.delete>[0]
      options?: Parameters<typeof client.webhooks.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.webhooks.delete>[0]
            options?: Parameters<typeof client.webhooks.delete>[1]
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
  const mutationDefaults = getDeleteWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWebhooksIncomingCreateConversationIdMutationKey() {
  return ['webhooks', '/webhooks/incoming/create/{conversationId}', 'POST'] as const
}

export function getPostWebhooksIncomingCreateConversationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.create>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks.incoming.create>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.create>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks.incoming.create>['post']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks.incoming.create>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksIncomingCreateConversationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.incoming
        .create(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksIncomingCreateConversationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.create>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks.incoming.create>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.create>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.webhooks.incoming.create>['post']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks.incoming.create>['post']>[1]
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
  const mutationDefaults = getPostWebhooksIncomingCreateConversationIdMutationOptions<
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

export function getWebhooksIncomingUserUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks.incoming.user>[0]>,
  options?: Parameters<ReturnType<typeof client.webhooks.incoming.user>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks/incoming/user/{userId}', toValue(params), keyArgs] as const
}

export function getWebhooksIncomingUserUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks.incoming.user>[0]>,
  options?: Parameters<ReturnType<typeof client.webhooks.incoming.user>['get']>[0],
) {
  return {
    queryKey: computed(() => getWebhooksIncomingUserUserIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.webhooks.incoming
        .user(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksIncomingUserUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.user>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks.incoming.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.user>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.user>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksIncomingUserUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks.incoming.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebhooksIncomingUserUserIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.webhooks.incoming
          .user(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWebhooksIncomingWebhookIdMutationKey() {
  return ['webhooks', '/webhooks/incoming/{webhookId}', 'POST'] as const
}

export function getPostWebhooksIncomingWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks.incoming>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks.incoming>['post']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks.incoming>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksIncomingWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.incoming(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksIncomingWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks.incoming>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.webhooks.incoming>['post']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks.incoming>['post']>[1]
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
  const mutationDefaults = getPostWebhooksIncomingWebhookIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteWebhooksIncomingWebhookIdMutationKey() {
  return ['webhooks', '/webhooks/incoming/{webhookId}', 'DELETE'] as const
}

export function getDeleteWebhooksIncomingWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks.incoming>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks.incoming>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks.incoming>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksIncomingWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.incoming(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksIncomingWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks.incoming>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.webhooks.incoming>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks.incoming>['delete']>[1]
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
  const mutationDefaults = getDeleteWebhooksIncomingWebhookIdMutationOptions<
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

export function getPostWebhooksPresenceMutationKey() {
  return ['webhooks', '/webhooks/presence', 'POST'] as const
}

export function getPostWebhooksPresenceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.presence.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.presence.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.presence.post>[0]
      options?: Parameters<typeof client.webhooks.presence.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksPresenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.presence.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksPresence<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.presence.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.webhooks.presence.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.webhooks.presence.post>[0]
            options?: Parameters<typeof client.webhooks.presence.post>[1]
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
  const mutationDefaults = getPostWebhooksPresenceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutWebhooksPresenceIdMutationKey() {
  return ['webhooks', '/webhooks/presence/{id}', 'PUT'] as const
}

export function getPutWebhooksPresenceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.presence>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks.presence>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks.presence>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks.presence>['put']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks.presence>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebhooksPresenceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.presence(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebhooksPresenceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.presence>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks.presence>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks.presence>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.webhooks.presence>['put']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks.presence>['put']>[1]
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
  const mutationDefaults = getPutWebhooksPresenceIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebhooksIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
) {
  return ['webhooks', '/webhooks/{id}', toValue(params)] as const
}

export function getWebhooksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  return {
    queryKey: computed(() => getWebhooksIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webhooks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebhooksIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webhooks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWebhooksIdMutationKey() {
  return ['webhooks', '/webhooks/{id}', 'PUT'] as const
}

export function getPutWebhooksIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebhooksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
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
  const mutationDefaults = getPutWebhooksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWebhooksIdMutationKey() {
  return ['webhooks', '/webhooks/{id}', 'DELETE'] as const
}

export function getDeleteWebhooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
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
  const mutationDefaults = getDeleteWebhooksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
