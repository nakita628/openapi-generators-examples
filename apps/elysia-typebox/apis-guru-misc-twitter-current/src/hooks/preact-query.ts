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

export function get_2Key() {
  return ['2'] as const
}

export function get2ComplianceJobsQueryKey(
  options: Parameters<(typeof client)['2']['compliance']['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/compliance/jobs', keyArgs] as const
}

export function get2ComplianceJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['compliance']['jobs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ComplianceJobsQueryKey>
  >({
    queryKey: get2ComplianceJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].compliance.jobs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2ComplianceJobs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ComplianceJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['compliance']['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2ComplianceJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2ComplianceJobs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ComplianceJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['compliance']['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2ComplianceJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2ComplianceJobsMutationKey() {
  return ['2', '/2/compliance/jobs', 'POST'] as const
}

export function getPost2ComplianceJobsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['compliance']['jobs']['post']>[0]
      options?: Parameters<(typeof client)['2']['compliance']['jobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ComplianceJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].compliance.jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ComplianceJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['compliance']['jobs']['post']>[0]
          options?: Parameters<(typeof client)['2']['compliance']['jobs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ComplianceJobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2ComplianceJobsIdQueryKey(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/compliance/jobs/{id}', params, keyArgs] as const
}

export function get2ComplianceJobsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ComplianceJobsIdQueryKey>
  >({
    queryKey: get2ComplianceJobsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].compliance
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2ComplianceJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ComplianceJobsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2ComplianceJobsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2ComplianceJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ComplianceJobsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2ComplianceJobsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2DmConversationsMutationKey() {
  return ['2', '/2/dm_conversations', 'POST'] as const
}

export function getPost2DmConversationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['dm_conversations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['dm_conversations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['dm_conversations']['post']>[0]
      options?: Parameters<(typeof client)['2']['dm_conversations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2DmConversationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].dm_conversations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2DmConversations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['dm_conversations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['dm_conversations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['dm_conversations']['post']>[0]
          options?: Parameters<(typeof client)['2']['dm_conversations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2DmConversationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2DmConversationsWithParticipantIdDmEventsQueryKey(
  params: Parameters<(typeof client)['2']['dm_conversations']['with']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/dm_conversations/with/{participant_id}/dm_events', params, keyArgs] as const
}

export function get2DmConversationsWithParticipantIdDmEventsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']['with']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2DmConversationsWithParticipantIdDmEventsQueryKey>
  >({
    queryKey: get2DmConversationsWithParticipantIdDmEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].dm_conversations
        .with(params)
        .dm_events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2DmConversationsWithParticipantIdDmEvents<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']['with']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2DmConversationsWithParticipantIdDmEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2DmConversationsWithParticipantIdDmEventsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2DmConversationsWithParticipantIdDmEvents<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']['with']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2DmConversationsWithParticipantIdDmEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2DmConversationsWithParticipantIdDmEventsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost2DmConversationsWithParticipantIdMessagesMutationKey() {
  return ['2', '/2/dm_conversations/with/{participant_id}/messages', 'POST'] as const
}

export function getPost2DmConversationsWithParticipantIdMessagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['dm_conversations']['with']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2DmConversationsWithParticipantIdMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].dm_conversations
        .with(params)
        .messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2DmConversationsWithParticipantIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']['with']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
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
  const mutationDefaults = getPost2DmConversationsWithParticipantIdMessagesMutationOptions<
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

export function getPost2DmConversationsDmConversationIdMessagesMutationKey() {
  return ['2', '/2/dm_conversations/{dm_conversation_id}/messages', 'POST'] as const
}

export function getPost2DmConversationsDmConversationIdMessagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['dm_conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2DmConversationsDmConversationIdMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2']
        .dm_conversations(params)
        .messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2DmConversationsDmConversationIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']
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
  const mutationDefaults = getPost2DmConversationsDmConversationIdMessagesMutationOptions<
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

export function get2DmConversationsIdDmEventsQueryKey(
  params: Parameters<(typeof client)['2']['dm_conversations']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/dm_conversations/{id}/dm_events', params, keyArgs] as const
}

export function get2DmConversationsIdDmEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2DmConversationsIdDmEventsQueryKey>
  >({
    queryKey: get2DmConversationsIdDmEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .dm_conversations(params)
        .dm_events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2DmConversationsIdDmEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2DmConversationsIdDmEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2DmConversationsIdDmEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2DmConversationsIdDmEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2DmConversationsIdDmEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2DmConversationsIdDmEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2DmEventsQueryKey(
  options?: Parameters<(typeof client)['2']['dm_events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/dm_events', keyArgs] as const
}

export function get2DmEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['2']['dm_events']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof get2DmEventsQueryKey>
  >({
    queryKey: get2DmEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].dm_events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2DmEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2DmEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['dm_events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2DmEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2DmEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2DmEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['dm_events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2DmEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2ListsMutationKey() {
  return ['2', '/2/lists', 'POST'] as const
}

export function getPost2ListsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['lists']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['2']['lists']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['lists']['post']>[0]
      options?: Parameters<(typeof client)['2']['lists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].lists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2Lists<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['lists']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['lists']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['lists']['post']>[0]
          options?: Parameters<(typeof client)['2']['lists']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ListsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2ListsIdQueryKey(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['lists']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/lists/{id}', params, keyArgs] as const
}

export function get2ListsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['lists']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ListsIdQueryKey>
  >({
    queryKey: get2ListsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .lists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2ListsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ListsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2ListsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2ListsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ListsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2ListsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPut2ListsIdMutationKey() {
  return ['2', '/2/lists/{id}', 'PUT'] as const
}

export function getPut2ListsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['lists']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['lists']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['lists']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut2ListsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].lists(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut2ListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['lists']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['lists']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut2ListsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2ListsIdMutationKey() {
  return ['2', '/2/lists/{id}', 'DELETE'] as const
}

export function getDelete2ListsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['lists']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2']['lists']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['lists']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2ListsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].lists(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2ListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2']['lists']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['lists']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2ListsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2ListsIdFollowersQueryKey(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['lists']>['followers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/lists/{id}/followers', params, keyArgs] as const
}

export function get2ListsIdFollowersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['lists']>['followers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ListsIdFollowersQueryKey>
  >({
    queryKey: get2ListsIdFollowersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .lists(params)
        .followers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2ListsIdFollowers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ListsIdFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['followers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2ListsIdFollowersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2ListsIdFollowers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ListsIdFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['followers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2ListsIdFollowersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2ListsIdMembersQueryKey(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/lists/{id}/members', params, keyArgs] as const
}

export function get2ListsIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ListsIdMembersQueryKey>
  >({
    queryKey: get2ListsIdMembersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .lists(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2ListsIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ListsIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2ListsIdMembersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2ListsIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ListsIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2ListsIdMembersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2ListsIdMembersMutationKey() {
  return ['2', '/2/lists/{id}/members', 'POST'] as const
}

export function getPost2ListsIdMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['lists']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ListsIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].lists(params).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ListsIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ListsIdMembersMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2ListsIdMembersUserIdMutationKey() {
  return ['2', '/2/lists/{id}/members/{user_id}', 'DELETE'] as const
}

export function getDelete2ListsIdMembersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['lists']>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2ListsIdMembersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].lists(params).members(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2ListsIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['lists']>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']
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
  const mutationDefaults = getDelete2ListsIdMembersUserIdMutationOptions<TError, TOnMutateResult>(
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

export function get2ListsIdTweetsQueryKey(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/lists/{id}/tweets', params, keyArgs] as const
}

export function get2ListsIdTweetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ListsIdTweetsQueryKey>
  >({
    queryKey: get2ListsIdTweetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .lists(params)
        .tweets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2ListsIdTweets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ListsIdTweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2ListsIdTweetsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2ListsIdTweets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ListsIdTweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2ListsIdTweetsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2OpenapiJsonQueryKey() {
  return ['2', '/2/openapi.json'] as const
}

export function get2OpenapiJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['2']['openapi.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2OpenapiJsonQueryKey>
  >({
    queryKey: get2OpenapiJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']['openapi.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2OpenapiJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2OpenapiJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['openapi.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2OpenapiJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2OpenapiJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2OpenapiJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['openapi.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2OpenapiJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2SpacesQueryKey(options: Parameters<(typeof client)['2']['spaces']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/spaces', keyArgs] as const
}

export function get2SpacesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['2']['spaces']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof get2SpacesQueryKey>
  >({
    queryKey: get2SpacesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].spaces.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2Spaces<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SpacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['spaces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2SpacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2Spaces<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SpacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['spaces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2SpacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2SpacesByCreatorIdsQueryKey(
  options: Parameters<(typeof client)['2']['spaces']['by']['creator_ids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/spaces/by/creator_ids', keyArgs] as const
}

export function get2SpacesByCreatorIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['spaces']['by']['creator_ids']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2SpacesByCreatorIdsQueryKey>
  >({
    queryKey: get2SpacesByCreatorIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].spaces.by.creator_ids.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2SpacesByCreatorIds<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SpacesByCreatorIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['spaces']['by']['creator_ids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2SpacesByCreatorIdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2SpacesByCreatorIds<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SpacesByCreatorIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['spaces']['by']['creator_ids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2SpacesByCreatorIdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2SpacesSearchQueryKey(
  options: Parameters<(typeof client)['2']['spaces']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/spaces/search', keyArgs] as const
}

export function get2SpacesSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['spaces']['search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2SpacesSearchQueryKey>
  >({
    queryKey: get2SpacesSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].spaces.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2SpacesSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SpacesSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['spaces']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2SpacesSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2SpacesSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SpacesSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['spaces']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2SpacesSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2SpacesIdQueryKey(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/spaces/{id}', params, keyArgs] as const
}

export function get2SpacesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2SpacesIdQueryKey>
  >({
    queryKey: get2SpacesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .spaces(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2SpacesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SpacesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2SpacesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2SpacesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SpacesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2SpacesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2SpacesIdBuyersQueryKey(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/spaces/{id}/buyers', params, keyArgs] as const
}

export function get2SpacesIdBuyersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2SpacesIdBuyersQueryKey>
  >({
    queryKey: get2SpacesIdBuyersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .spaces(params)
        .buyers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2SpacesIdBuyers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SpacesIdBuyersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2SpacesIdBuyersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2SpacesIdBuyers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SpacesIdBuyersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2SpacesIdBuyersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2SpacesIdTweetsQueryKey(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/spaces/{id}/tweets', params, keyArgs] as const
}

export function get2SpacesIdTweetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2SpacesIdTweetsQueryKey>
  >({
    queryKey: get2SpacesIdTweetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .spaces(params)
        .tweets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2SpacesIdTweets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SpacesIdTweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2SpacesIdTweetsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2SpacesIdTweets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SpacesIdTweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2SpacesIdTweetsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2TweetsQueryKey(options: Parameters<(typeof client)['2']['tweets']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets', keyArgs] as const
}

export function get2TweetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['2']['tweets']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsQueryKey>
  >({
    queryKey: get2TweetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2Tweets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2TweetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2Tweets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2TweetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2TweetsMutationKey() {
  return ['2', '/2/tweets', 'POST'] as const
}

export function getPost2TweetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['tweets']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['2']['tweets']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['tweets']['post']>[0]
      options?: Parameters<(typeof client)['2']['tweets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2TweetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].tweets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2Tweets<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['tweets']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['tweets']['post']>[0]
          options?: Parameters<(typeof client)['2']['tweets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2TweetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2TweetsComplianceStreamQueryKey(
  options: Parameters<(typeof client)['2']['tweets']['compliance']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/compliance/stream', keyArgs] as const
}

export function get2TweetsComplianceStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['tweets']['compliance']['stream']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsComplianceStreamQueryKey>
  >({
    queryKey: get2TweetsComplianceStreamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.compliance.stream.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsComplianceStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsComplianceStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['compliance']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2TweetsComplianceStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsComplianceStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsComplianceStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['compliance']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2TweetsComplianceStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2TweetsCountsAllQueryKey(
  options: Parameters<(typeof client)['2']['tweets']['counts']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/counts/all', keyArgs] as const
}

export function get2TweetsCountsAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['tweets']['counts']['all']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsCountsAllQueryKey>
  >({
    queryKey: get2TweetsCountsAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.counts.all.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsCountsAll<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsCountsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['counts']['all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2TweetsCountsAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsCountsAll<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsCountsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['counts']['all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2TweetsCountsAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2TweetsCountsRecentQueryKey(
  options: Parameters<(typeof client)['2']['tweets']['counts']['recent']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/counts/recent', keyArgs] as const
}

export function get2TweetsCountsRecentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['tweets']['counts']['recent']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsCountsRecentQueryKey>
  >({
    queryKey: get2TweetsCountsRecentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.counts.recent.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsCountsRecent<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsCountsRecentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['counts']['recent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2TweetsCountsRecentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsCountsRecent<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsCountsRecentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['counts']['recent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2TweetsCountsRecentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2TweetsFirehoseStreamQueryKey(
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/firehose/stream', keyArgs] as const
}

export function get2TweetsFirehoseStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsFirehoseStreamQueryKey>
  >({
    queryKey: get2TweetsFirehoseStreamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.firehose.stream.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsFirehoseStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsFirehoseStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2TweetsFirehoseStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsFirehoseStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsFirehoseStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2TweetsFirehoseStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2TweetsLabelStreamQueryKey(
  options?: Parameters<(typeof client)['2']['tweets']['label']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/label/stream', keyArgs] as const
}

export function get2TweetsLabelStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['tweets']['label']['stream']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsLabelStreamQueryKey>
  >({
    queryKey: get2TweetsLabelStreamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.label.stream.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsLabelStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsLabelStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['tweets']['label']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2TweetsLabelStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsLabelStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsLabelStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['tweets']['label']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2TweetsLabelStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2TweetsSampleStreamQueryKey(
  options?: Parameters<(typeof client)['2']['tweets']['sample']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/sample/stream', keyArgs] as const
}

export function get2TweetsSampleStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['tweets']['sample']['stream']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsSampleStreamQueryKey>
  >({
    queryKey: get2TweetsSampleStreamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.sample.stream.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsSampleStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSampleStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['tweets']['sample']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2TweetsSampleStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsSampleStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSampleStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['tweets']['sample']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2TweetsSampleStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2TweetsSample10StreamQueryKey(
  options: Parameters<(typeof client)['2']['tweets']['sample10']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/sample10/stream', keyArgs] as const
}

export function get2TweetsSample10StreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['tweets']['sample10']['stream']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsSample10StreamQueryKey>
  >({
    queryKey: get2TweetsSample10StreamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.sample10.stream.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsSample10Stream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSample10StreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['sample10']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2TweetsSample10StreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsSample10Stream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSample10StreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['sample10']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2TweetsSample10StreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2TweetsSearchAllQueryKey(
  options: Parameters<(typeof client)['2']['tweets']['search']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/search/all', keyArgs] as const
}

export function get2TweetsSearchAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['tweets']['search']['all']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsSearchAllQueryKey>
  >({
    queryKey: get2TweetsSearchAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.search.all.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsSearchAll<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSearchAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['search']['all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2TweetsSearchAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsSearchAll<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSearchAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['search']['all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2TweetsSearchAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2TweetsSearchRecentQueryKey(
  options: Parameters<(typeof client)['2']['tweets']['search']['recent']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/search/recent', keyArgs] as const
}

export function get2TweetsSearchRecentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['tweets']['search']['recent']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsSearchRecentQueryKey>
  >({
    queryKey: get2TweetsSearchRecentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.search.recent.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsSearchRecent<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSearchRecentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['search']['recent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2TweetsSearchRecentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsSearchRecent<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSearchRecentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['search']['recent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2TweetsSearchRecentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2TweetsSearchStreamQueryKey(
  options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/search/stream', keyArgs] as const
}

export function get2TweetsSearchStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsSearchStreamQueryKey>
  >({
    queryKey: get2TweetsSearchStreamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.search.stream.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsSearchStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSearchStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2TweetsSearchStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsSearchStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSearchStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2TweetsSearchStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2TweetsSearchStreamRulesQueryKey(
  options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/search/stream/rules', keyArgs] as const
}

export function get2TweetsSearchStreamRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsSearchStreamRulesQueryKey>
  >({
    queryKey: get2TweetsSearchStreamRulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.search.stream.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsSearchStreamRules<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSearchStreamRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2TweetsSearchStreamRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsSearchStreamRules<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSearchStreamRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2TweetsSearchStreamRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2TweetsSearchStreamRulesMutationKey() {
  return ['2', '/2/tweets/search/stream/rules', 'POST'] as const
}

export function getPost2TweetsSearchStreamRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>[0]
      options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2TweetsSearchStreamRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].tweets.search.stream.rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2TweetsSearchStreamRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>[0]
          options?: Parameters<
            (typeof client)['2']['tweets']['search']['stream']['rules']['post']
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
  const mutationDefaults = getPost2TweetsSearchStreamRulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2TweetsIdQueryKey(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/{id}', params, keyArgs] as const
}

export function get2TweetsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsIdQueryKey>
  >({
    queryKey: get2TweetsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .tweets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2TweetsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2TweetsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDelete2TweetsIdMutationKey() {
  return ['2', '/2/tweets/{id}', 'DELETE'] as const
}

export function getDelete2TweetsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['tweets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2']['tweets']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2TweetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].tweets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2TweetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2']['tweets']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2TweetsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2TweetsIdLikingUsersQueryKey(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/{id}/liking_users', params, keyArgs] as const
}

export function get2TweetsIdLikingUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsIdLikingUsersQueryKey>
  >({
    queryKey: get2TweetsIdLikingUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .tweets(params)
        .liking_users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsIdLikingUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsIdLikingUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2TweetsIdLikingUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2TweetsIdLikingUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsIdLikingUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2TweetsIdLikingUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2TweetsIdQuoteTweetsQueryKey(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/{id}/quote_tweets', params, keyArgs] as const
}

export function get2TweetsIdQuoteTweetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsIdQuoteTweetsQueryKey>
  >({
    queryKey: get2TweetsIdQuoteTweetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .tweets(params)
        .quote_tweets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsIdQuoteTweets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsIdQuoteTweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2TweetsIdQuoteTweetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2TweetsIdQuoteTweets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsIdQuoteTweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2TweetsIdQuoteTweetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2TweetsIdRetweetedByQueryKey(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/{id}/retweeted_by', params, keyArgs] as const
}

export function get2TweetsIdRetweetedByQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsIdRetweetedByQueryKey>
  >({
    queryKey: get2TweetsIdRetweetedByQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .tweets(params)
        .retweeted_by.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsIdRetweetedBy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsIdRetweetedByQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2TweetsIdRetweetedByQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2TweetsIdRetweetedBy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsIdRetweetedByQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2TweetsIdRetweetedByQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPut2TweetsTweetIdHiddenMutationKey() {
  return ['2', '/2/tweets/{tweet_id}/hidden', 'PUT'] as const
}

export function getPut2TweetsTweetIdHiddenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['tweets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut2TweetsTweetIdHiddenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].tweets(params).hidden.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut2TweetsTweetIdHidden<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut2TweetsTweetIdHiddenMutationOptions<TError, TOnMutateResult>(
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

export function get2UsersQueryKey(options: Parameters<(typeof client)['2']['users']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users', keyArgs] as const
}

export function get2UsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['2']['users']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['2']['users']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersQueryKey>
  >({
    queryKey: get2UsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2Users<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['2']['users']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2UsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2Users<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['2']['users']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2UsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsersByQueryKey(
  options: Parameters<(typeof client)['2']['users']['by']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/by', keyArgs] as const
}

export function get2UsersByQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['2']['users']['by']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersByQueryKey>
  >({
    queryKey: get2UsersByQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].users.by.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersBy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersByQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['users']['by']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2UsersByQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersBy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersByQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['users']['by']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2UsersByQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsersByUsernameUsernameQueryKey(
  params: Parameters<(typeof client)['2']['users']['by']['username']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/by/username/{username}', params, keyArgs] as const
}

export function get2UsersByUsernameUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']['by']['username']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersByUsernameUsernameQueryKey>
  >({
    queryKey: get2UsersByUsernameUsernameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].users.by
        .username(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersByUsernameUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']['by']['username']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersByUsernameUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2UsersByUsernameUsernameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2UsersByUsernameUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']['by']['username']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersByUsernameUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2UsersByUsernameUsernameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2UsersComplianceStreamQueryKey(
  options: Parameters<(typeof client)['2']['users']['compliance']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/compliance/stream', keyArgs] as const
}

export function get2UsersComplianceStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['users']['compliance']['stream']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersComplianceStreamQueryKey>
  >({
    queryKey: get2UsersComplianceStreamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].users.compliance.stream.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersComplianceStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersComplianceStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['users']['compliance']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2UsersComplianceStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersComplianceStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersComplianceStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['users']['compliance']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2UsersComplianceStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsersMeQueryKey(
  options?: Parameters<(typeof client)['2']['users']['me']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/me', keyArgs] as const
}

export function get2UsersMeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['2']['users']['me']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersMeQueryKey>
  >({
    queryKey: get2UsersMeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersMe<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['users']['me']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersMe<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['users']['me']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsersIdQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}', params, keyArgs] as const
}

export function get2UsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdQueryKey>
  >({
    queryKey: get2UsersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsersIdBlockingQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/blocking', params, keyArgs] as const
}

export function get2UsersIdBlockingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdBlockingQueryKey>
  >({
    queryKey: get2UsersIdBlockingQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .blocking.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdBlocking<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdBlockingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersIdBlockingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersIdBlocking<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdBlockingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersIdBlockingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2UsersIdBlockingMutationKey() {
  return ['2', '/2/users/{id}/blocking', 'POST'] as const
}

export function getPost2UsersIdBlockingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2UsersIdBlockingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).blocking.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2UsersIdBlocking<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2UsersIdBlockingMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2UsersIdBookmarksQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/bookmarks', params, keyArgs] as const
}

export function get2UsersIdBookmarksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdBookmarksQueryKey>
  >({
    queryKey: get2UsersIdBookmarksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .bookmarks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdBookmarks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdBookmarksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersIdBookmarksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersIdBookmarks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdBookmarksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersIdBookmarksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2UsersIdBookmarksMutationKey() {
  return ['2', '/2/users/{id}/bookmarks', 'POST'] as const
}

export function getPost2UsersIdBookmarksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2UsersIdBookmarksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).bookmarks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2UsersIdBookmarks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2UsersIdBookmarksMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2UsersIdBookmarksTweetIdMutationKey() {
  return ['2', '/2/users/{id}/bookmarks/{tweet_id}', 'DELETE'] as const
}

export function getDelete2UsersIdBookmarksTweetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2UsersIdBookmarksTweetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2']
        .users(params)
        .bookmarks(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2UsersIdBookmarksTweetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']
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
  const mutationDefaults = getDelete2UsersIdBookmarksTweetIdMutationOptions<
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

export function get2UsersIdFollowedListsQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/followed_lists', params, keyArgs] as const
}

export function get2UsersIdFollowedListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdFollowedListsQueryKey>
  >({
    queryKey: get2UsersIdFollowedListsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .followed_lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdFollowedLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdFollowedListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2UsersIdFollowedListsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2UsersIdFollowedLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdFollowedListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2UsersIdFollowedListsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost2UsersIdFollowedListsMutationKey() {
  return ['2', '/2/users/{id}/followed_lists', 'POST'] as const
}

export function getPost2UsersIdFollowedListsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2UsersIdFollowedListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).followed_lists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2UsersIdFollowedLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['users']>['followed_lists']['post']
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
  const mutationDefaults = getPost2UsersIdFollowedListsMutationOptions<TError, TOnMutateResult>(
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

export function getDelete2UsersIdFollowedListsListIdMutationKey() {
  return ['2', '/2/users/{id}/followed_lists/{list_id}', 'DELETE'] as const
}

export function getDelete2UsersIdFollowedListsListIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2UsersIdFollowedListsListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2']
        .users(params)
        .followed_lists(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2UsersIdFollowedListsListId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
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
  const mutationDefaults = getDelete2UsersIdFollowedListsListIdMutationOptions<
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

export function get2UsersIdFollowersQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['followers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/followers', params, keyArgs] as const
}

export function get2UsersIdFollowersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['followers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdFollowersQueryKey>
  >({
    queryKey: get2UsersIdFollowersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .followers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdFollowers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['followers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersIdFollowersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersIdFollowers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['followers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersIdFollowersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsersIdFollowingQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['following']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/following', params, keyArgs] as const
}

export function get2UsersIdFollowingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['following']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdFollowingQueryKey>
  >({
    queryKey: get2UsersIdFollowingQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .following.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdFollowing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdFollowingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['following']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersIdFollowingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersIdFollowing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdFollowingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['following']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersIdFollowingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2UsersIdFollowingMutationKey() {
  return ['2', '/2/users/{id}/following', 'POST'] as const
}

export function getPost2UsersIdFollowingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['users']>['following']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['users']>['following']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2UsersIdFollowingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).following.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2UsersIdFollowing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['users']>['following']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['users']>['following']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2UsersIdFollowingMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2UsersIdLikedTweetsQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/liked_tweets', params, keyArgs] as const
}

export function get2UsersIdLikedTweetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdLikedTweetsQueryKey>
  >({
    queryKey: get2UsersIdLikedTweetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .liked_tweets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdLikedTweets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdLikedTweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2UsersIdLikedTweetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2UsersIdLikedTweets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdLikedTweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2UsersIdLikedTweetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost2UsersIdLikesMutationKey() {
  return ['2', '/2/users/{id}/likes', 'POST'] as const
}

export function getPost2UsersIdLikesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['users']>['likes']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['users']>['likes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2UsersIdLikesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).likes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2UsersIdLikes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['users']>['likes']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['users']>['likes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2UsersIdLikesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2UsersIdLikesTweetIdMutationKey() {
  return ['2', '/2/users/{id}/likes/{tweet_id}', 'DELETE'] as const
}

export function getDelete2UsersIdLikesTweetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['likes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2UsersIdLikesTweetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).likes(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2UsersIdLikesTweetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['likes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']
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
  const mutationDefaults = getDelete2UsersIdLikesTweetIdMutationOptions<TError, TOnMutateResult>(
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

export function get2UsersIdListMembershipsQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/list_memberships', params, keyArgs] as const
}

export function get2UsersIdListMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdListMembershipsQueryKey>
  >({
    queryKey: get2UsersIdListMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .list_memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdListMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdListMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2UsersIdListMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2UsersIdListMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdListMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2UsersIdListMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2UsersIdMentionsQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['mentions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/mentions', params, keyArgs] as const
}

export function get2UsersIdMentionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['mentions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdMentionsQueryKey>
  >({
    queryKey: get2UsersIdMentionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .mentions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdMentions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdMentionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['mentions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersIdMentionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersIdMentions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdMentionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['mentions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersIdMentionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsersIdMutingQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/muting', params, keyArgs] as const
}

export function get2UsersIdMutingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdMutingQueryKey>
  >({
    queryKey: get2UsersIdMutingQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .muting.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdMuting<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdMutingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersIdMutingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersIdMuting<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdMutingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersIdMutingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2UsersIdMutingMutationKey() {
  return ['2', '/2/users/{id}/muting', 'POST'] as const
}

export function getPost2UsersIdMutingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2UsersIdMutingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).muting.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2UsersIdMuting<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2UsersIdMutingMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2UsersIdOwnedListsQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/owned_lists', params, keyArgs] as const
}

export function get2UsersIdOwnedListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdOwnedListsQueryKey>
  >({
    queryKey: get2UsersIdOwnedListsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .owned_lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdOwnedLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdOwnedListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersIdOwnedListsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersIdOwnedLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdOwnedListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersIdOwnedListsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsersIdPinnedListsQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/pinned_lists', params, keyArgs] as const
}

export function get2UsersIdPinnedListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdPinnedListsQueryKey>
  >({
    queryKey: get2UsersIdPinnedListsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .pinned_lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdPinnedLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdPinnedListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2UsersIdPinnedListsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2UsersIdPinnedLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdPinnedListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2UsersIdPinnedListsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost2UsersIdPinnedListsMutationKey() {
  return ['2', '/2/users/{id}/pinned_lists', 'POST'] as const
}

export function getPost2UsersIdPinnedListsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2UsersIdPinnedListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).pinned_lists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2UsersIdPinnedLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2UsersIdPinnedListsMutationOptions<TError, TOnMutateResult>(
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

export function getDelete2UsersIdPinnedListsListIdMutationKey() {
  return ['2', '/2/users/{id}/pinned_lists/{list_id}', 'DELETE'] as const
}

export function getDelete2UsersIdPinnedListsListIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2UsersIdPinnedListsListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2']
        .users(params)
        .pinned_lists(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2UsersIdPinnedListsListId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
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
  const mutationDefaults = getDelete2UsersIdPinnedListsListIdMutationOptions<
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

export function getPost2UsersIdRetweetsMutationKey() {
  return ['2', '/2/users/{id}/retweets', 'POST'] as const
}

export function getPost2UsersIdRetweetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2UsersIdRetweetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).retweets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2UsersIdRetweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2UsersIdRetweetsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2UsersIdRetweetsSourceTweetIdMutationKey() {
  return ['2', '/2/users/{id}/retweets/{source_tweet_id}', 'DELETE'] as const
}

export function getDelete2UsersIdRetweetsSourceTweetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2UsersIdRetweetsSourceTweetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2']
        .users(params)
        .retweets(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2UsersIdRetweetsSourceTweetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']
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
  const mutationDefaults = getDelete2UsersIdRetweetsSourceTweetIdMutationOptions<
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

export function get2UsersIdTimelinesReverseChronologicalQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/timelines/reverse_chronological', params, keyArgs] as const
}

export function get2UsersIdTimelinesReverseChronologicalQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdTimelinesReverseChronologicalQueryKey>
  >({
    queryKey: get2UsersIdTimelinesReverseChronologicalQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .timelines.reverse_chronological.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdTimelinesReverseChronological<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdTimelinesReverseChronologicalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2UsersIdTimelinesReverseChronologicalQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2UsersIdTimelinesReverseChronological<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdTimelinesReverseChronologicalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2UsersIdTimelinesReverseChronologicalQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2UsersIdTweetsQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['tweets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/tweets', params, keyArgs] as const
}

export function get2UsersIdTweetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['tweets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdTweetsQueryKey>
  >({
    queryKey: get2UsersIdTweetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .tweets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdTweets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdTweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersIdTweetsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersIdTweets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdTweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersIdTweetsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDelete2UsersSourceUserIdBlockingTargetUserIdMutationKey() {
  return ['2', '/2/users/{source_user_id}/blocking/{target_user_id}', 'DELETE'] as const
}

export function getDelete2UsersSourceUserIdBlockingTargetUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2UsersSourceUserIdBlockingTargetUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2']
        .users(params)
        .blocking(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2UsersSourceUserIdBlockingTargetUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']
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
  const mutationDefaults = getDelete2UsersSourceUserIdBlockingTargetUserIdMutationOptions<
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

export function getDelete2UsersSourceUserIdFollowingTargetUserIdMutationKey() {
  return ['2', '/2/users/{source_user_id}/following/{target_user_id}', 'DELETE'] as const
}

export function getDelete2UsersSourceUserIdFollowingTargetUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['following']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2UsersSourceUserIdFollowingTargetUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2']
        .users(params)
        .following(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2UsersSourceUserIdFollowingTargetUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['following']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']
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
  const mutationDefaults = getDelete2UsersSourceUserIdFollowingTargetUserIdMutationOptions<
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

export function getDelete2UsersSourceUserIdMutingTargetUserIdMutationKey() {
  return ['2', '/2/users/{source_user_id}/muting/{target_user_id}', 'DELETE'] as const
}

export function getDelete2UsersSourceUserIdMutingTargetUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['muting']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2UsersSourceUserIdMutingTargetUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).muting(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2UsersSourceUserIdMutingTargetUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['muting']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']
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
  const mutationDefaults = getDelete2UsersSourceUserIdMutingTargetUserIdMutationOptions<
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
