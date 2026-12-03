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

export function getActionsKey() {
  return ['actions'] as const
}

export function getBatchKey() {
  return ['batch'] as const
}

export function getBoardsKey() {
  return ['boards'] as const
}

export function getCardsKey() {
  return ['cards'] as const
}

export function getChecklistsKey() {
  return ['checklists'] as const
}

export function getLabelsKey() {
  return ['labels'] as const
}

export function getListsKey() {
  return ['lists'] as const
}

export function getMembersKey() {
  return ['members'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getOrganizationsKey() {
  return ['organizations'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getSessionsKey() {
  return ['sessions'] as const
}

export function getTokensKey() {
  return ['tokens'] as const
}

export function getTypesKey() {
  return ['types'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getActionsIdActionQueryKey(
  params: Parameters<typeof client.actions>[0],
  options: Parameters<ReturnType<typeof client.actions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}', params, keyArgs] as const
}

export function getActionsIdActionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.actions>[0],
  options: Parameters<ReturnType<typeof client.actions>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdActionQueryKey>
  >({
    queryKey: getActionsIdActionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useActionsIdAction<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.actions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.actions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionsIdActionQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionsIdAction<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.actions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.actions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionsIdActionQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutActionsIdActionMutationKey() {
  return ['actions', '/actions/{idAction}', 'PUT'] as const
}

export function getPutActionsIdActionMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.actions>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.actions>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.actions>['put']>[0]
      options: Parameters<ReturnType<typeof client.actions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutActionsIdActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutActionsIdAction<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.actions>['put']>[0]
          options: Parameters<ReturnType<typeof client.actions>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutActionsIdActionMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteActionsIdActionMutationKey() {
  return ['actions', '/actions/{idAction}', 'DELETE'] as const
}

export function getDeleteActionsIdActionMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.actions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.actions>['delete']>[0]
      options: Parameters<ReturnType<typeof client.actions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteActionsIdActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteActionsIdAction<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.actions>['delete']>[0]
          options: Parameters<ReturnType<typeof client.actions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteActionsIdActionMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionsIdActionBoardQueryKey(
  params: Parameters<typeof client.actions>[0],
  options: Parameters<ReturnType<typeof client.actions>['board']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/board', params, keyArgs] as const
}

export function getActionsIdActionBoardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options: Parameters<ReturnType<typeof client.actions>['board']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actions>['board']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdActionBoardQueryKey>
  >({
    queryKey: getActionsIdActionBoardQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .board.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useActionsIdActionBoard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['board']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionBoardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.actions>['board']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionsIdActionBoardQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionsIdActionBoard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['board']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionBoardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.actions>['board']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionsIdActionBoardQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getActionsIdActionBoardFieldQueryKey(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['board']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.actions>['board']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/board/{field}', params, params2, keyArgs] as const
}

export function getActionsIdActionBoardFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['board']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['board']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['board']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.actions>['board']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['board']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdActionBoardFieldQueryKey>
  >({
    queryKey: getActionsIdActionBoardFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .board(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useActionsIdActionBoardField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['board']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['board']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['board']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['board']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionBoardFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.actions>['board']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionsIdActionBoardFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionsIdActionBoardField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['board']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['board']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['board']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['board']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionBoardFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.actions>['board']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionsIdActionBoardFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getActionsIdActionCardQueryKey(
  params: Parameters<typeof client.actions>[0],
  options: Parameters<ReturnType<typeof client.actions>['card']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/card', params, keyArgs] as const
}

export function getActionsIdActionCardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['card']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['card']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options: Parameters<ReturnType<typeof client.actions>['card']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actions>['card']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdActionCardQueryKey>
  >({
    queryKey: getActionsIdActionCardQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .card.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useActionsIdActionCard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['card']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['card']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['card']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionCardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.actions>['card']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionsIdActionCardQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionsIdActionCard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['card']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['card']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['card']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionCardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.actions>['card']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionsIdActionCardQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getActionsIdActionCardFieldQueryKey(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['card']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.actions>['card']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/card/{field}', params, params2, keyArgs] as const
}

export function getActionsIdActionCardFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['card']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['card']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['card']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.actions>['card']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['card']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdActionCardFieldQueryKey>
  >({
    queryKey: getActionsIdActionCardFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .card(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useActionsIdActionCardField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['card']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['card']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['card']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['card']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionCardFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.actions>['card']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionsIdActionCardFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionsIdActionCardField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['card']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['card']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['card']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['card']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionCardFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.actions>['card']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionsIdActionCardFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getActionsIdActionDisplayQueryKey(
  params: Parameters<typeof client.actions>[0],
  options: Parameters<ReturnType<typeof client.actions>['display']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/display', params, keyArgs] as const
}

export function getActionsIdActionDisplayQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['display']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['display']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options: Parameters<ReturnType<typeof client.actions>['display']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actions>['display']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdActionDisplayQueryKey>
  >({
    queryKey: getActionsIdActionDisplayQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .display.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useActionsIdActionDisplay<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['display']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['display']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['display']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionDisplayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.actions>['display']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionsIdActionDisplayQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionsIdActionDisplay<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['display']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['display']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['display']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionDisplayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.actions>['display']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionsIdActionDisplayQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getActionsIdActionEntitiesQueryKey(
  params: Parameters<typeof client.actions>[0],
  options: Parameters<ReturnType<typeof client.actions>['entities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/entities', params, keyArgs] as const
}

export function getActionsIdActionEntitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['entities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['entities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options: Parameters<ReturnType<typeof client.actions>['entities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actions>['entities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdActionEntitiesQueryKey>
  >({
    queryKey: getActionsIdActionEntitiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .entities.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useActionsIdActionEntities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['entities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['entities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['entities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.actions>['entities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionsIdActionEntitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionsIdActionEntities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['entities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['entities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['entities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.actions>['entities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionsIdActionEntitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getActionsIdActionListQueryKey(
  params: Parameters<typeof client.actions>[0],
  options: Parameters<ReturnType<typeof client.actions>['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/list', params, keyArgs] as const
}

export function getActionsIdActionListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options: Parameters<ReturnType<typeof client.actions>['list']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actions>['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdActionListQueryKey>
  >({
    queryKey: getActionsIdActionListQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .list.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useActionsIdActionList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.actions>['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionsIdActionListQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionsIdActionList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.actions>['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionsIdActionListQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getActionsIdActionListFieldQueryKey(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['list']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.actions>['list']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/list/{field}', params, params2, keyArgs] as const
}

export function getActionsIdActionListFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['list']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['list']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['list']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.actions>['list']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['list']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdActionListFieldQueryKey>
  >({
    queryKey: getActionsIdActionListFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .list(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useActionsIdActionListField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['list']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['list']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['list']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['list']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionListFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.actions>['list']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionsIdActionListFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionsIdActionListField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['list']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['list']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['list']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['list']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionListFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.actions>['list']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionsIdActionListFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getActionsIdActionMemberQueryKey(
  params: Parameters<typeof client.actions>[0],
  options: Parameters<ReturnType<typeof client.actions>['member']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/member', params, keyArgs] as const
}

export function getActionsIdActionMemberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['member']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['member']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options: Parameters<ReturnType<typeof client.actions>['member']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actions>['member']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdActionMemberQueryKey>
  >({
    queryKey: getActionsIdActionMemberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .member.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useActionsIdActionMember<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['member']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['member']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['member']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionMemberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.actions>['member']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionsIdActionMemberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionsIdActionMember<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['member']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['member']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['member']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionMemberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.actions>['member']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionsIdActionMemberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getActionsIdActionMemberFieldQueryKey(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['member']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.actions>['member']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/member/{field}', params, params2, keyArgs] as const
}

export function getActionsIdActionMemberFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['member']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['member']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['member']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.actions>['member']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['member']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdActionMemberFieldQueryKey>
  >({
    queryKey: getActionsIdActionMemberFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .member(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useActionsIdActionMemberField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['member']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['member']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['member']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['member']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionMemberFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.actions>['member']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionsIdActionMemberFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionsIdActionMemberField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['member']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['member']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['member']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['member']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionMemberFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.actions>['member']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionsIdActionMemberFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getActionsIdActionMemberCreatorQueryKey(
  params: Parameters<typeof client.actions>[0],
  options: Parameters<ReturnType<typeof client.actions>['memberCreator']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/memberCreator', params, keyArgs] as const
}

export function getActionsIdActionMemberCreatorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['memberCreator']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['memberCreator']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options: Parameters<ReturnType<typeof client.actions>['memberCreator']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actions>['memberCreator']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdActionMemberCreatorQueryKey>
  >({
    queryKey: getActionsIdActionMemberCreatorQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .memberCreator.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useActionsIdActionMemberCreator<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['memberCreator']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['memberCreator']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['memberCreator']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionMemberCreatorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.actions>['memberCreator']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionsIdActionMemberCreatorQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionsIdActionMemberCreator<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['memberCreator']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['memberCreator']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['memberCreator']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionMemberCreatorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.actions>['memberCreator']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionsIdActionMemberCreatorQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getActionsIdActionMemberCreatorFieldQueryKey(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['memberCreator']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.actions>['memberCreator']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/memberCreator/{field}', params, params2, keyArgs] as const
}

export function getActionsIdActionMemberCreatorFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['memberCreator']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.actions>['memberCreator']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['memberCreator']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.actions>['memberCreator']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['memberCreator']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdActionMemberCreatorFieldQueryKey>
  >({
    queryKey: getActionsIdActionMemberCreatorFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .memberCreator(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useActionsIdActionMemberCreatorField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['memberCreator']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.actions>['memberCreator']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['memberCreator']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.actions>['memberCreator']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionMemberCreatorFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.actions>['memberCreator']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionsIdActionMemberCreatorFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionsIdActionMemberCreatorField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['memberCreator']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.actions>['memberCreator']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['memberCreator']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.actions>['memberCreator']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionMemberCreatorFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.actions>['memberCreator']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionsIdActionMemberCreatorFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getActionsIdActionOrganizationQueryKey(
  params: Parameters<typeof client.actions>[0],
  options: Parameters<ReturnType<typeof client.actions>['organization']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/organization', params, keyArgs] as const
}

export function getActionsIdActionOrganizationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['organization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['organization']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options: Parameters<ReturnType<typeof client.actions>['organization']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actions>['organization']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdActionOrganizationQueryKey>
  >({
    queryKey: getActionsIdActionOrganizationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .organization.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useActionsIdActionOrganization<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['organization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['organization']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['organization']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionOrganizationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.actions>['organization']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionsIdActionOrganizationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionsIdActionOrganization<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['organization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['organization']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['organization']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionOrganizationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.actions>['organization']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionsIdActionOrganizationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getActionsIdActionOrganizationFieldQueryKey(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['organization']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.actions>['organization']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/organization/{field}', params, params2, keyArgs] as const
}

export function getActionsIdActionOrganizationFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['organization']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.actions>['organization']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['organization']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.actions>['organization']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['organization']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdActionOrganizationFieldQueryKey>
  >({
    queryKey: getActionsIdActionOrganizationFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .organization(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useActionsIdActionOrganizationField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['organization']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.actions>['organization']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['organization']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['organization']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionOrganizationFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.actions>['organization']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionsIdActionOrganizationFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionsIdActionOrganizationField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['organization']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.actions>['organization']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['organization']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['organization']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionOrganizationFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.actions>['organization']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionsIdActionOrganizationFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutActionsIdActionTextMutationKey() {
  return ['actions', '/actions/{idAction}/text', 'PUT'] as const
}

export function getPutActionsIdActionTextMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['text']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.actions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actions>['text']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.actions>['text']['put']>[0]
      options: Parameters<ReturnType<typeof client.actions>['text']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutActionsIdActionTextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actions(params).text.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutActionsIdActionText<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['text']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['text']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.actions>['text']['put']>[0]
          options: Parameters<ReturnType<typeof client.actions>['text']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutActionsIdActionTextMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionsIdActionFieldQueryKey(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.actions>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/{field}', params, params2, keyArgs] as const
}

export function getActionsIdActionFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.actions>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdActionFieldQueryKey>
  >({
    queryKey: getActionsIdActionFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useActionsIdActionField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.actions>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionsIdActionFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionsIdActionField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.actions>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionsIdActionFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBatchQueryKey(options: Parameters<typeof client.batch.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['batch', '/batch', keyArgs] as const
}

export function getBatchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.batch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.batch.get>>['error'], null>,
>(options: Parameters<typeof client.batch.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.batch.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBatchQueryKey>
  >({
    queryKey: getBatchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.batch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBatch<
  TData = Extract<Awaited<ReturnType<typeof client.batch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.batch.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.batch.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBatchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.batch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBatchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBatch<
  TData = Extract<Awaited<ReturnType<typeof client.batch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.batch.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.batch.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBatchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.batch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBatchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBoardsMutationKey() {
  return ['boards', '/boards', 'POST'] as const
}

export function getPostBoardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.boards.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.boards.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.boards.post>[0]
      options: Parameters<typeof client.boards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBoardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBoards<
  TError = Exclude<Awaited<ReturnType<typeof client.boards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.boards.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.boards.post>[0]
          options: Parameters<typeof client.boards.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBoardsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBoardsIdBoardQueryKey(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}', params, keyArgs] as const
}

export function getBoardsIdBoardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdBoardQueryKey>
  >({
    queryKey: getBoardsIdBoardQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsIdBoard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBoardsIdBoardQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBoardsIdBoard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBoardsIdBoardQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutBoardsIdBoardMutationKey() {
  return ['boards', '/boards/{idBoard}', 'PUT'] as const
}

export function getPutBoardsIdBoardMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.boards>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoard<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBoardsIdBoardMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBoardsIdBoardActionsQueryKey(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/actions', params, keyArgs] as const
}

export function getBoardsIdBoardActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['actions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdBoardActionsQueryKey>
  >({
    queryKey: getBoardsIdBoardActionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .actions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsIdBoardActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBoardsIdBoardActionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoardsIdBoardActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBoardsIdBoardActionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBoardsIdBoardBoardStarsQueryKey(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['boardStars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/boardStars', params, keyArgs] as const
}

export function getBoardsIdBoardBoardStarsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['boardStars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['boardStars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['boardStars']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['boardStars']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdBoardBoardStarsQueryKey>
  >({
    queryKey: getBoardsIdBoardBoardStarsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .boardStars.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsIdBoardBoardStars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['boardStars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['boardStars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['boardStars']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardBoardStarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['boardStars']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBoardsIdBoardBoardStarsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoardsIdBoardBoardStars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['boardStars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['boardStars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['boardStars']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardBoardStarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['boardStars']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBoardsIdBoardBoardStarsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBoardsIdBoardCalendarKeyGenerateMutationKey() {
  return ['boards', '/boards/{idBoard}/calendarKey/generate', 'POST'] as const
}

export function getPostBoardsIdBoardCalendarKeyGenerateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['calendarKey']['generate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['calendarKey']['generate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.boards>['calendarKey']['generate']['post']>[0]
      options: Parameters<ReturnType<typeof client.boards>['calendarKey']['generate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBoardsIdBoardCalendarKeyGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).calendarKey.generate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBoardsIdBoardCalendarKeyGenerate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['calendarKey']['generate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['calendarKey']['generate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.boards>['calendarKey']['generate']['post']>[0]
          options: Parameters<
            ReturnType<typeof client.boards>['calendarKey']['generate']['post']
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
  const mutationDefaults = getPostBoardsIdBoardCalendarKeyGenerateMutationOptions<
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

export function getBoardsIdBoardCardsQueryKey(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['cards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/cards', params, keyArgs] as const
}

export function getBoardsIdBoardCardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['cards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['cards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['cards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdBoardCardsQueryKey>
  >({
    queryKey: getBoardsIdBoardCardsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .cards.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsIdBoardCards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['cards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['cards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['cards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBoardsIdBoardCardsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBoardsIdBoardCards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['cards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['cards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['cards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBoardsIdBoardCardsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBoardsIdBoardCardsFilterQueryKey(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['cards']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/cards/{filter}', params, params2, keyArgs] as const
}

export function getBoardsIdBoardCardsFilterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['cards']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdBoardCardsFilterQueryKey>
  >({
    queryKey: getBoardsIdBoardCardsFilterQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .cards(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsIdBoardCardsFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['cards']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardCardsFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBoardsIdBoardCardsFilterQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoardsIdBoardCardsFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['cards']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardCardsFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBoardsIdBoardCardsFilterQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBoardsIdBoardCardsIdCardQueryKey(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['cards']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/cards/{idCard}', params, params2, keyArgs] as const
}

export function getBoardsIdBoardCardsIdCardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['cards']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdBoardCardsIdCardQueryKey>
  >({
    queryKey: getBoardsIdBoardCardsIdCardQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .cards(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsIdBoardCardsIdCard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['cards']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardCardsIdCardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBoardsIdBoardCardsIdCardQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoardsIdBoardCardsIdCard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['cards']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardCardsIdCardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBoardsIdBoardCardsIdCardQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBoardsIdBoardChecklistsQueryKey(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['checklists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/checklists', params, keyArgs] as const
}

export function getBoardsIdBoardChecklistsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['checklists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdBoardChecklistsQueryKey>
  >({
    queryKey: getBoardsIdBoardChecklistsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .checklists.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsIdBoardChecklists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardChecklistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['checklists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBoardsIdBoardChecklistsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoardsIdBoardChecklists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardChecklistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['checklists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBoardsIdBoardChecklistsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBoardsIdBoardChecklistsMutationKey() {
  return ['boards', '/boards/{idBoard}/checklists', 'POST'] as const
}

export function getPostBoardsIdBoardChecklistsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['checklists']['post']>[0]
      options: Parameters<ReturnType<typeof client.boards>['checklists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBoardsIdBoardChecklistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).checklists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBoardsIdBoardChecklists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['checklists']['post']>[0]
          options: Parameters<ReturnType<typeof client.boards>['checklists']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBoardsIdBoardChecklistsMutationOptions<TError, TOnMutateResult>(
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

export function getPutBoardsIdBoardClosedMutationKey() {
  return ['boards', '/boards/{idBoard}/closed', 'PUT'] as const
}

export function getPutBoardsIdBoardClosedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['closed']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['closed']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['closed']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['closed']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardClosedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).closed.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardClosed<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['closed']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['closed']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['closed']['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['closed']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBoardsIdBoardClosedMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBoardsIdBoardDeltasQueryKey(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['deltas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/deltas', params, keyArgs] as const
}

export function getBoardsIdBoardDeltasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['deltas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['deltas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['deltas']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['deltas']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdBoardDeltasQueryKey>
  >({
    queryKey: getBoardsIdBoardDeltasQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .deltas.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsIdBoardDeltas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['deltas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['deltas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['deltas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardDeltasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['deltas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBoardsIdBoardDeltasQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoardsIdBoardDeltas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['deltas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['deltas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['deltas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardDeltasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['deltas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBoardsIdBoardDeltasQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBoardsIdBoardDescMutationKey() {
  return ['boards', '/boards/{idBoard}/desc', 'PUT'] as const
}

export function getPutBoardsIdBoardDescMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['desc']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['desc']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['desc']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['desc']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardDescMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).desc.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardDesc<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['desc']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['desc']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['desc']['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['desc']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBoardsIdBoardDescMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBoardsIdBoardEmailKeyGenerateMutationKey() {
  return ['boards', '/boards/{idBoard}/emailKey/generate', 'POST'] as const
}

export function getPostBoardsIdBoardEmailKeyGenerateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['emailKey']['generate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['emailKey']['generate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.boards>['emailKey']['generate']['post']>[0]
      options: Parameters<ReturnType<typeof client.boards>['emailKey']['generate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBoardsIdBoardEmailKeyGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).emailKey.generate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBoardsIdBoardEmailKeyGenerate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['emailKey']['generate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['emailKey']['generate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.boards>['emailKey']['generate']['post']>[0]
          options: Parameters<ReturnType<typeof client.boards>['emailKey']['generate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBoardsIdBoardEmailKeyGenerateMutationOptions<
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

export function getPutBoardsIdBoardIdOrganizationMutationKey() {
  return ['boards', '/boards/{idBoard}/idOrganization', 'PUT'] as const
}

export function getPutBoardsIdBoardIdOrganizationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['idOrganization']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['idOrganization']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['idOrganization']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['idOrganization']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardIdOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).idOrganization.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardIdOrganization<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['idOrganization']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['idOrganization']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['idOrganization']['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['idOrganization']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBoardsIdBoardIdOrganizationMutationOptions<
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

export function getPutBoardsIdBoardLabelNamesBlueMutationKey() {
  return ['boards', '/boards/{idBoard}/labelNames/blue', 'PUT'] as const
}

export function getPutBoardsIdBoardLabelNamesBlueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labelNames']['blue']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['labelNames']['blue']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['labelNames']['blue']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['labelNames']['blue']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardLabelNamesBlueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).labelNames.blue.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardLabelNamesBlue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labelNames']['blue']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['labelNames']['blue']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['labelNames']['blue']['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['labelNames']['blue']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBoardsIdBoardLabelNamesBlueMutationOptions<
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

export function getPutBoardsIdBoardLabelNamesGreenMutationKey() {
  return ['boards', '/boards/{idBoard}/labelNames/green', 'PUT'] as const
}

export function getPutBoardsIdBoardLabelNamesGreenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labelNames']['green']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['labelNames']['green']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['labelNames']['green']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['labelNames']['green']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardLabelNamesGreenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).labelNames.green.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardLabelNamesGreen<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labelNames']['green']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['labelNames']['green']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['labelNames']['green']['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['labelNames']['green']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBoardsIdBoardLabelNamesGreenMutationOptions<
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

export function getPutBoardsIdBoardLabelNamesOrangeMutationKey() {
  return ['boards', '/boards/{idBoard}/labelNames/orange', 'PUT'] as const
}

export function getPutBoardsIdBoardLabelNamesOrangeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labelNames']['orange']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['labelNames']['orange']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['labelNames']['orange']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['labelNames']['orange']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardLabelNamesOrangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).labelNames.orange.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardLabelNamesOrange<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labelNames']['orange']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['labelNames']['orange']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['labelNames']['orange']['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['labelNames']['orange']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBoardsIdBoardLabelNamesOrangeMutationOptions<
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

export function getPutBoardsIdBoardLabelNamesPurpleMutationKey() {
  return ['boards', '/boards/{idBoard}/labelNames/purple', 'PUT'] as const
}

export function getPutBoardsIdBoardLabelNamesPurpleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labelNames']['purple']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['labelNames']['purple']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['labelNames']['purple']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['labelNames']['purple']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardLabelNamesPurpleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).labelNames.purple.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardLabelNamesPurple<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labelNames']['purple']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['labelNames']['purple']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['labelNames']['purple']['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['labelNames']['purple']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBoardsIdBoardLabelNamesPurpleMutationOptions<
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

export function getPutBoardsIdBoardLabelNamesRedMutationKey() {
  return ['boards', '/boards/{idBoard}/labelNames/red', 'PUT'] as const
}

export function getPutBoardsIdBoardLabelNamesRedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labelNames']['red']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['labelNames']['red']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['labelNames']['red']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['labelNames']['red']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardLabelNamesRedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).labelNames.red.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardLabelNamesRed<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labelNames']['red']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['labelNames']['red']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['labelNames']['red']['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['labelNames']['red']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBoardsIdBoardLabelNamesRedMutationOptions<TError, TOnMutateResult>(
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

export function getPutBoardsIdBoardLabelNamesYellowMutationKey() {
  return ['boards', '/boards/{idBoard}/labelNames/yellow', 'PUT'] as const
}

export function getPutBoardsIdBoardLabelNamesYellowMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labelNames']['yellow']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['labelNames']['yellow']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['labelNames']['yellow']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['labelNames']['yellow']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardLabelNamesYellowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).labelNames.yellow.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardLabelNamesYellow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labelNames']['yellow']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['labelNames']['yellow']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['labelNames']['yellow']['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['labelNames']['yellow']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBoardsIdBoardLabelNamesYellowMutationOptions<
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

export function getBoardsIdBoardLabelsQueryKey(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['labels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/labels', params, keyArgs] as const
}

export function getBoardsIdBoardLabelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['labels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdBoardLabelsQueryKey>
  >({
    queryKey: getBoardsIdBoardLabelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .labels.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsIdBoardLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBoardsIdBoardLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoardsIdBoardLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBoardsIdBoardLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBoardsIdBoardLabelsMutationKey() {
  return ['boards', '/boards/{idBoard}/labels', 'POST'] as const
}

export function getPostBoardsIdBoardLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['labels']['post']>[0]
      options: Parameters<ReturnType<typeof client.boards>['labels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBoardsIdBoardLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBoardsIdBoardLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['labels']['post']>[0]
          options: Parameters<ReturnType<typeof client.boards>['labels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBoardsIdBoardLabelsMutationOptions<TError, TOnMutateResult>(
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

export function getBoardsIdBoardLabelsIdLabelQueryKey(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['labels']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['labels']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/labels/{idLabel}', params, params2, keyArgs] as const
}

export function getBoardsIdBoardLabelsIdLabelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['labels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['labels']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['labels']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['labels']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['labels']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdBoardLabelsIdLabelQueryKey>
  >({
    queryKey: getBoardsIdBoardLabelsIdLabelQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .labels(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsIdBoardLabelsIdLabel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['labels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['labels']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['labels']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['labels']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardLabelsIdLabelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.boards>['labels']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBoardsIdBoardLabelsIdLabelQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoardsIdBoardLabelsIdLabel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['labels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['labels']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['labels']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['labels']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardLabelsIdLabelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.boards>['labels']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBoardsIdBoardLabelsIdLabelQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBoardsIdBoardListsQueryKey(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/lists', params, keyArgs] as const
}

export function getBoardsIdBoardListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['lists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdBoardListsQueryKey>
  >({
    queryKey: getBoardsIdBoardListsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .lists.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsIdBoardLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBoardsIdBoardListsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBoardsIdBoardLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBoardsIdBoardListsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBoardsIdBoardListsMutationKey() {
  return ['boards', '/boards/{idBoard}/lists', 'POST'] as const
}

export function getPostBoardsIdBoardListsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['lists']['post']>[0]
      options: Parameters<ReturnType<typeof client.boards>['lists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBoardsIdBoardListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).lists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBoardsIdBoardLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['lists']['post']>[0]
          options: Parameters<ReturnType<typeof client.boards>['lists']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBoardsIdBoardListsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBoardsIdBoardListsFilterQueryKey(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['lists']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/lists/{filter}', params, params2, keyArgs] as const
}

export function getBoardsIdBoardListsFilterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['lists']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdBoardListsFilterQueryKey>
  >({
    queryKey: getBoardsIdBoardListsFilterQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .lists(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsIdBoardListsFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['lists']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardListsFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBoardsIdBoardListsFilterQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoardsIdBoardListsFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['lists']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardListsFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBoardsIdBoardListsFilterQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBoardsIdBoardMarkAsViewedMutationKey() {
  return ['boards', '/boards/{idBoard}/markAsViewed', 'POST'] as const
}

export function getPostBoardsIdBoardMarkAsViewedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['markAsViewed']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['markAsViewed']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.boards>['markAsViewed']['post']>[0]
      options: Parameters<ReturnType<typeof client.boards>['markAsViewed']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBoardsIdBoardMarkAsViewedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).markAsViewed.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBoardsIdBoardMarkAsViewed<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['markAsViewed']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['markAsViewed']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.boards>['markAsViewed']['post']>[0]
          options: Parameters<ReturnType<typeof client.boards>['markAsViewed']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBoardsIdBoardMarkAsViewedMutationOptions<TError, TOnMutateResult>(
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

export function getBoardsIdBoardMembersQueryKey(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/members', params, keyArgs] as const
}

export function getBoardsIdBoardMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdBoardMembersQueryKey>
  >({
    queryKey: getBoardsIdBoardMembersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .members.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsIdBoardMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBoardsIdBoardMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoardsIdBoardMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBoardsIdBoardMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBoardsIdBoardMembersMutationKey() {
  return ['boards', '/boards/{idBoard}/members', 'PUT'] as const
}

export function getPutBoardsIdBoardMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['members']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['members']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['members']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['members']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).members.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['members']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['members']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['members']['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['members']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBoardsIdBoardMembersMutationOptions<TError, TOnMutateResult>(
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

export function getBoardsIdBoardMembersFilterQueryKey(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['members']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/members/{filter}', params, params2, keyArgs] as const
}

export function getBoardsIdBoardMembersFilterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['members']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdBoardMembersFilterQueryKey>
  >({
    queryKey: getBoardsIdBoardMembersFilterQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .members(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsIdBoardMembersFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['members']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardMembersFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBoardsIdBoardMembersFilterQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoardsIdBoardMembersFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['members']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardMembersFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBoardsIdBoardMembersFilterQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBoardsIdBoardMembersIdMemberMutationKey() {
  return ['boards', '/boards/{idBoard}/members/{idMember}', 'PUT'] as const
}

export function getPutBoardsIdBoardMembersIdMemberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['put']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardMembersIdMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).members(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardMembersIdMember<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['put']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBoardsIdBoardMembersIdMemberMutationOptions<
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

export function getDeleteBoardsIdBoardMembersIdMemberMutationKey() {
  return ['boards', '/boards/{idBoard}/members/{idMember}', 'DELETE'] as const
}

export function getDeleteBoardsIdBoardMembersIdMemberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBoardsIdBoardMembersIdMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).members(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBoardsIdBoardMembersIdMember<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBoardsIdBoardMembersIdMemberMutationOptions<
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

export function getBoardsIdBoardMembersIdMemberCardsQueryKey(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['members']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['cards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/members/{idMember}/cards', params, params2, keyArgs] as const
}

export function getBoardsIdBoardMembersIdMemberCardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['cards']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['members']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['cards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['cards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdBoardMembersIdMemberCardsQueryKey>
  >({
    queryKey: getBoardsIdBoardMembersIdMemberCardsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .members(params2)
        .cards.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsIdBoardMembersIdMemberCards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['cards']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['members']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['cards']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardMembersIdMemberCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['cards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBoardsIdBoardMembersIdMemberCardsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoardsIdBoardMembersIdMemberCards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['cards']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['members']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['cards']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardMembersIdMemberCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['cards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBoardsIdBoardMembersIdMemberCardsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBoardsIdBoardMembersInvitedQueryKey(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['membersInvited']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/membersInvited', params, keyArgs] as const
}

export function getBoardsIdBoardMembersInvitedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['membersInvited']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['membersInvited']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['membersInvited']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['membersInvited']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdBoardMembersInvitedQueryKey>
  >({
    queryKey: getBoardsIdBoardMembersInvitedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .membersInvited.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsIdBoardMembersInvited<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['membersInvited']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['membersInvited']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['membersInvited']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardMembersInvitedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['membersInvited']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBoardsIdBoardMembersInvitedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoardsIdBoardMembersInvited<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['membersInvited']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['membersInvited']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['membersInvited']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardMembersInvitedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['membersInvited']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBoardsIdBoardMembersInvitedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBoardsIdBoardMembersInvitedFieldQueryKey(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['membersInvited']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['membersInvited']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/membersInvited/{field}', params, params2, keyArgs] as const
}

export function getBoardsIdBoardMembersInvitedFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['membersInvited']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['membersInvited']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['membersInvited']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['membersInvited']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['membersInvited']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdBoardMembersInvitedFieldQueryKey>
  >({
    queryKey: getBoardsIdBoardMembersInvitedFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .membersInvited(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsIdBoardMembersInvitedField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['membersInvited']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['membersInvited']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['membersInvited']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.boards>['membersInvited']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardMembersInvitedFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.boards>['membersInvited']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBoardsIdBoardMembersInvitedFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoardsIdBoardMembersInvitedField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['membersInvited']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['membersInvited']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['membersInvited']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.boards>['membersInvited']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardMembersInvitedFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.boards>['membersInvited']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBoardsIdBoardMembersInvitedFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBoardsIdBoardMembershipsQueryKey(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/memberships', params, keyArgs] as const
}

export function getBoardsIdBoardMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdBoardMembershipsQueryKey>
  >({
    queryKey: getBoardsIdBoardMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .memberships.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsIdBoardMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBoardsIdBoardMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoardsIdBoardMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBoardsIdBoardMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBoardsIdBoardMembershipsIdMembershipQueryKey(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['memberships']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['memberships']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'boards',
    '/boards/{idBoard}/memberships/{idMembership}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getBoardsIdBoardMembershipsIdMembershipQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['memberships']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['memberships']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['memberships']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['memberships']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['memberships']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdBoardMembershipsIdMembershipQueryKey>
  >({
    queryKey: getBoardsIdBoardMembershipsIdMembershipQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .memberships(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsIdBoardMembershipsIdMembership<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['memberships']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['memberships']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['memberships']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['memberships']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardMembershipsIdMembershipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.boards>['memberships']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBoardsIdBoardMembershipsIdMembershipQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoardsIdBoardMembershipsIdMembership<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['memberships']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['memberships']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['memberships']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['memberships']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardMembershipsIdMembershipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.boards>['memberships']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBoardsIdBoardMembershipsIdMembershipQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBoardsIdBoardMembershipsIdMembershipMutationKey() {
  return ['boards', '/boards/{idBoard}/memberships/{idMembership}', 'PUT'] as const
}

export function getPutBoardsIdBoardMembershipsIdMembershipMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['memberships']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardMembershipsIdMembershipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).memberships(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardMembershipsIdMembership<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['memberships']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBoardsIdBoardMembershipsIdMembershipMutationOptions<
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

export function getBoardsIdBoardMyPrefsQueryKey(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['myPrefs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/myPrefs', params, keyArgs] as const
}

export function getBoardsIdBoardMyPrefsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['myPrefs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdBoardMyPrefsQueryKey>
  >({
    queryKey: getBoardsIdBoardMyPrefsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .myPrefs.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsIdBoardMyPrefs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardMyPrefsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['myPrefs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBoardsIdBoardMyPrefsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoardsIdBoardMyPrefs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardMyPrefsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['myPrefs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBoardsIdBoardMyPrefsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBoardsIdBoardMyPrefsEmailPositionMutationKey() {
  return ['boards', '/boards/{idBoard}/myPrefs/emailPosition', 'PUT'] as const
}

export function getPutBoardsIdBoardMyPrefsEmailPositionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardMyPrefsEmailPositionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).myPrefs.emailPosition.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardMyPrefsEmailPosition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']>[0]
          options: Parameters<
            ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']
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
  const mutationDefaults = getPutBoardsIdBoardMyPrefsEmailPositionMutationOptions<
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

export function getPutBoardsIdBoardMyPrefsIdEmailListMutationKey() {
  return ['boards', '/boards/{idBoard}/myPrefs/idEmailList', 'PUT'] as const
}

export function getPutBoardsIdBoardMyPrefsIdEmailListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardMyPrefsIdEmailListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).myPrefs.idEmailList.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardMyPrefsIdEmailList<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBoardsIdBoardMyPrefsIdEmailListMutationOptions<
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

export function getPutBoardsIdBoardMyPrefsShowListGuideMutationKey() {
  return ['boards', '/boards/{idBoard}/myPrefs/showListGuide', 'PUT'] as const
}

export function getPutBoardsIdBoardMyPrefsShowListGuideMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['myPrefs']['showListGuide']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['showListGuide']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['myPrefs']['showListGuide']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['myPrefs']['showListGuide']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardMyPrefsShowListGuideMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).myPrefs.showListGuide.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardMyPrefsShowListGuide<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['myPrefs']['showListGuide']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['showListGuide']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['myPrefs']['showListGuide']['put']>[0]
          options: Parameters<
            ReturnType<typeof client.boards>['myPrefs']['showListGuide']['put']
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
  const mutationDefaults = getPutBoardsIdBoardMyPrefsShowListGuideMutationOptions<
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

export function getPutBoardsIdBoardMyPrefsShowSidebarMutationKey() {
  return ['boards', '/boards/{idBoard}/myPrefs/showSidebar', 'PUT'] as const
}

export function getPutBoardsIdBoardMyPrefsShowSidebarMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardMyPrefsShowSidebarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).myPrefs.showSidebar.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardMyPrefsShowSidebar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBoardsIdBoardMyPrefsShowSidebarMutationOptions<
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

export function getPutBoardsIdBoardMyPrefsShowSidebarActivityMutationKey() {
  return ['boards', '/boards/{idBoard}/myPrefs/showSidebarActivity', 'PUT'] as const
}

export function getPutBoardsIdBoardMyPrefsShowSidebarActivityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']>[0]
      options: Parameters<
        ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardMyPrefsShowSidebarActivityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .boards(params)
        .myPrefs.showSidebarActivity.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardMyPrefsShowSidebarActivity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']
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
  const mutationDefaults = getPutBoardsIdBoardMyPrefsShowSidebarActivityMutationOptions<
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

export function getPutBoardsIdBoardMyPrefsShowSidebarBoardActionsMutationKey() {
  return ['boards', '/boards/{idBoard}/myPrefs/showSidebarBoardActions', 'PUT'] as const
}

export function getPutBoardsIdBoardMyPrefsShowSidebarBoardActionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardMyPrefsShowSidebarBoardActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .boards(params)
        .myPrefs.showSidebarBoardActions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardMyPrefsShowSidebarBoardActions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']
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
  const mutationDefaults = getPutBoardsIdBoardMyPrefsShowSidebarBoardActionsMutationOptions<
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

export function getPutBoardsIdBoardMyPrefsShowSidebarMembersMutationKey() {
  return ['boards', '/boards/{idBoard}/myPrefs/showSidebarMembers', 'PUT'] as const
}

export function getPutBoardsIdBoardMyPrefsShowSidebarMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']>[0]
      options: Parameters<
        ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardMyPrefsShowSidebarMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .boards(params)
        .myPrefs.showSidebarMembers.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardMyPrefsShowSidebarMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']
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
  const mutationDefaults = getPutBoardsIdBoardMyPrefsShowSidebarMembersMutationOptions<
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

export function getPutBoardsIdBoardNameMutationKey() {
  return ['boards', '/boards/{idBoard}/name', 'PUT'] as const
}

export function getPutBoardsIdBoardNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['name']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['name']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['name']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['name']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).name.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['name']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['name']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['name']['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['name']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBoardsIdBoardNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBoardsIdBoardOrganizationQueryKey(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['organization']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/organization', params, keyArgs] as const
}

export function getBoardsIdBoardOrganizationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['organization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['organization']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: Parameters<ReturnType<typeof client.boards>['organization']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['organization']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdBoardOrganizationQueryKey>
  >({
    queryKey: getBoardsIdBoardOrganizationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .organization.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsIdBoardOrganization<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['organization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['organization']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['organization']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardOrganizationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['organization']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBoardsIdBoardOrganizationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoardsIdBoardOrganization<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['organization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['organization']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['organization']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardOrganizationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['organization']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBoardsIdBoardOrganizationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBoardsIdBoardOrganizationFieldQueryKey(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['organization']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['organization']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/organization/{field}', params, params2, keyArgs] as const
}

export function getBoardsIdBoardOrganizationFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['organization']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['organization']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['organization']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['organization']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['organization']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdBoardOrganizationFieldQueryKey>
  >({
    queryKey: getBoardsIdBoardOrganizationFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .organization(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsIdBoardOrganizationField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['organization']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['organization']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['organization']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['organization']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardOrganizationFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.boards>['organization']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBoardsIdBoardOrganizationFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoardsIdBoardOrganizationField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['organization']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['organization']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['organization']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['organization']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardOrganizationFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.boards>['organization']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBoardsIdBoardOrganizationFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBoardsIdBoardPowerUpsMutationKey() {
  return ['boards', '/boards/{idBoard}/powerUps', 'POST'] as const
}

export function getPostBoardsIdBoardPowerUpsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['powerUps']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['powerUps']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['powerUps']['post']>[0]
      options: Parameters<ReturnType<typeof client.boards>['powerUps']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBoardsIdBoardPowerUpsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).powerUps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBoardsIdBoardPowerUps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['powerUps']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['powerUps']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['powerUps']['post']>[0]
          options: Parameters<ReturnType<typeof client.boards>['powerUps']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBoardsIdBoardPowerUpsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteBoardsIdBoardPowerUpsPowerUpMutationKey() {
  return ['boards', '/boards/{idBoard}/powerUps/{powerUp}', 'DELETE'] as const
}

export function getDeleteBoardsIdBoardPowerUpsPowerUpMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['powerUps']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['powerUps']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['powerUps']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.boards>['powerUps']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.boards>['powerUps']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBoardsIdBoardPowerUpsPowerUpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).powerUps(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBoardsIdBoardPowerUpsPowerUp<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['powerUps']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['powerUps']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['powerUps']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.boards>['powerUps']>['delete']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.boards>['powerUps']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBoardsIdBoardPowerUpsPowerUpMutationOptions<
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

export function getPutBoardsIdBoardPrefsBackgroundMutationKey() {
  return ['boards', '/boards/{idBoard}/prefs/background', 'PUT'] as const
}

export function getPutBoardsIdBoardPrefsBackgroundMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['background']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['background']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['prefs']['background']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['prefs']['background']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardPrefsBackgroundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).prefs.background.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardPrefsBackground<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['background']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['background']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['prefs']['background']['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['prefs']['background']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBoardsIdBoardPrefsBackgroundMutationOptions<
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

export function getPutBoardsIdBoardPrefsCalendarFeedEnabledMutationKey() {
  return ['boards', '/boards/{idBoard}/prefs/calendarFeedEnabled', 'PUT'] as const
}

export function getPutBoardsIdBoardPrefsCalendarFeedEnabledMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['prefs']['calendarFeedEnabled']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['calendarFeedEnabled']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['prefs']['calendarFeedEnabled']['put']>[0]
      options: Parameters<
        ReturnType<typeof client.boards>['prefs']['calendarFeedEnabled']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardPrefsCalendarFeedEnabledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .boards(params)
        .prefs.calendarFeedEnabled.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardPrefsCalendarFeedEnabled<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['prefs']['calendarFeedEnabled']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.boards>['prefs']['calendarFeedEnabled']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.boards>['prefs']['calendarFeedEnabled']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.boards>['prefs']['calendarFeedEnabled']['put']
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
  const mutationDefaults = getPutBoardsIdBoardPrefsCalendarFeedEnabledMutationOptions<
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

export function getPutBoardsIdBoardPrefsCardAgingMutationKey() {
  return ['boards', '/boards/{idBoard}/prefs/cardAging', 'PUT'] as const
}

export function getPutBoardsIdBoardPrefsCardAgingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['cardAging']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['cardAging']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['prefs']['cardAging']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['prefs']['cardAging']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardPrefsCardAgingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).prefs.cardAging.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardPrefsCardAging<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['cardAging']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['cardAging']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['prefs']['cardAging']['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['prefs']['cardAging']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBoardsIdBoardPrefsCardAgingMutationOptions<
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

export function getPutBoardsIdBoardPrefsCardCoversMutationKey() {
  return ['boards', '/boards/{idBoard}/prefs/cardCovers', 'PUT'] as const
}

export function getPutBoardsIdBoardPrefsCardCoversMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['cardCovers']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['cardCovers']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['prefs']['cardCovers']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['prefs']['cardCovers']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardPrefsCardCoversMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).prefs.cardCovers.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardPrefsCardCovers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['cardCovers']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['cardCovers']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['prefs']['cardCovers']['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['prefs']['cardCovers']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBoardsIdBoardPrefsCardCoversMutationOptions<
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

export function getPutBoardsIdBoardPrefsCommentsMutationKey() {
  return ['boards', '/boards/{idBoard}/prefs/comments', 'PUT'] as const
}

export function getPutBoardsIdBoardPrefsCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['comments']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['comments']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['prefs']['comments']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['prefs']['comments']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardPrefsCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).prefs.comments.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardPrefsComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['comments']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['comments']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['prefs']['comments']['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['prefs']['comments']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBoardsIdBoardPrefsCommentsMutationOptions<TError, TOnMutateResult>(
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

export function getPutBoardsIdBoardPrefsInvitationsMutationKey() {
  return ['boards', '/boards/{idBoard}/prefs/invitations', 'PUT'] as const
}

export function getPutBoardsIdBoardPrefsInvitationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['invitations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['invitations']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['prefs']['invitations']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['prefs']['invitations']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardPrefsInvitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).prefs.invitations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardPrefsInvitations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['invitations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['invitations']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['prefs']['invitations']['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['prefs']['invitations']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBoardsIdBoardPrefsInvitationsMutationOptions<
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

export function getPutBoardsIdBoardPrefsPermissionLevelMutationKey() {
  return ['boards', '/boards/{idBoard}/prefs/permissionLevel', 'PUT'] as const
}

export function getPutBoardsIdBoardPrefsPermissionLevelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['prefs']['permissionLevel']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['permissionLevel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['prefs']['permissionLevel']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['prefs']['permissionLevel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardPrefsPermissionLevelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).prefs.permissionLevel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardPrefsPermissionLevel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['prefs']['permissionLevel']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['permissionLevel']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['prefs']['permissionLevel']['put']>[0]
          options: Parameters<
            ReturnType<typeof client.boards>['prefs']['permissionLevel']['put']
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
  const mutationDefaults = getPutBoardsIdBoardPrefsPermissionLevelMutationOptions<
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

export function getPutBoardsIdBoardPrefsSelfJoinMutationKey() {
  return ['boards', '/boards/{idBoard}/prefs/selfJoin', 'PUT'] as const
}

export function getPutBoardsIdBoardPrefsSelfJoinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['selfJoin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['selfJoin']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['prefs']['selfJoin']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['prefs']['selfJoin']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardPrefsSelfJoinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).prefs.selfJoin.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardPrefsSelfJoin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['selfJoin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['selfJoin']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['prefs']['selfJoin']['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['prefs']['selfJoin']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBoardsIdBoardPrefsSelfJoinMutationOptions<TError, TOnMutateResult>(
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

export function getPutBoardsIdBoardPrefsVotingMutationKey() {
  return ['boards', '/boards/{idBoard}/prefs/voting', 'PUT'] as const
}

export function getPutBoardsIdBoardPrefsVotingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['voting']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['voting']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['prefs']['voting']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['prefs']['voting']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardPrefsVotingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).prefs.voting.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardPrefsVoting<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['voting']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['prefs']['voting']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['prefs']['voting']['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['prefs']['voting']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBoardsIdBoardPrefsVotingMutationOptions<TError, TOnMutateResult>(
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

export function getPutBoardsIdBoardSubscribedMutationKey() {
  return ['boards', '/boards/{idBoard}/subscribed', 'PUT'] as const
}

export function getPutBoardsIdBoardSubscribedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['subscribed']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['subscribed']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['subscribed']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['subscribed']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdBoardSubscribedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).subscribed.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoardSubscribed<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['subscribed']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['subscribed']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['subscribed']['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['subscribed']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBoardsIdBoardSubscribedMutationOptions<TError, TOnMutateResult>(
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

export function getBoardsIdBoardFieldQueryKey(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.boards>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/{field}', params, params2, keyArgs] as const
}

export function getBoardsIdBoardFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.boards>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdBoardFieldQueryKey>
  >({
    queryKey: getBoardsIdBoardFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsIdBoardField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.boards>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBoardsIdBoardFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoardsIdBoardField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.boards>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBoardsIdBoardFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCardsMutationKey() {
  return ['cards', '/cards', 'POST'] as const
}

export function getPostCardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cards.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cards.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cards.post>[0]
      options: Parameters<typeof client.cards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCards<
  TError = Exclude<Awaited<ReturnType<typeof client.cards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.cards.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.cards.post>[0]
          options: Parameters<typeof client.cards.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCardsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCardsIdCardQueryKey(
  params: Parameters<typeof client.cards>[0],
  options: Parameters<ReturnType<typeof client.cards>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}', params, keyArgs] as const
}

export function getCardsIdCardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cards>[0],
  options: Parameters<ReturnType<typeof client.cards>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdCardQueryKey>
  >({
    queryKey: getCardsIdCardQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCardsIdCard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCardsIdCardQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCardsIdCard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCardsIdCardQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutCardsIdCardMutationKey() {
  return ['cards', '/cards/{idCard}', 'PUT'] as const
}

export function getPutCardsIdCardMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.cards>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['put']>[0]
      options: Parameters<ReturnType<typeof client.cards>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdCardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCardsIdCard<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cards>['put']>[0]
          options: Parameters<ReturnType<typeof client.cards>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCardsIdCardMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCardsIdCardMutationKey() {
  return ['cards', '/cards/{idCard}', 'DELETE'] as const
}

export function getDeleteCardsIdCardMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cards>['delete']>[0]
      options: Parameters<ReturnType<typeof client.cards>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCardsIdCardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCardsIdCard<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.cards>['delete']>[0]
          options: Parameters<ReturnType<typeof client.cards>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCardsIdCardMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCardsIdCardActionsQueryKey(
  params: Parameters<typeof client.cards>[0],
  options: Parameters<ReturnType<typeof client.cards>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}/actions', params, keyArgs] as const
}

export function getCardsIdCardActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: Parameters<ReturnType<typeof client.cards>['actions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdCardActionsQueryKey>
  >({
    queryKey: getCardsIdCardActionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .actions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCardsIdCardActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCardsIdCardActionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCardsIdCardActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCardsIdCardActionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCardsIdCardActionsCommentsMutationKey() {
  return ['cards', '/cards/{idCard}/actions/comments', 'POST'] as const
}

export function getPostCardsIdCardActionsCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['actions']['comments']['post']>[0]
      options: Parameters<ReturnType<typeof client.cards>['actions']['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsIdCardActionsCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).actions.comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCardsIdCardActionsComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['comments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cards>['actions']['comments']['post']>[0]
          options: Parameters<ReturnType<typeof client.cards>['actions']['comments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCardsIdCardActionsCommentsMutationOptions<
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

export function getPutCardsIdCardActionsIdActionCommentsMutationKey() {
  return ['cards', '/cards/{idCard}/actions/{idAction}/comments', 'PUT'] as const
}

export function getPutCardsIdCardActionsIdActionCommentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['actions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdCardActionsIdActionCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .cards(params)
        .actions(params2)
        .comments.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCardsIdCardActionsIdActionComments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['actions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']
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
  const mutationDefaults = getPutCardsIdCardActionsIdActionCommentsMutationOptions<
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

export function getDeleteCardsIdCardActionsIdActionCommentsMutationKey() {
  return ['cards', '/cards/{idCard}/actions/{idAction}/comments', 'DELETE'] as const
}

export function getDeleteCardsIdCardActionsIdActionCommentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['actions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCardsIdCardActionsIdActionCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .cards(params)
        .actions(params2)
        .comments.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCardsIdCardActionsIdActionComments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['actions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']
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
  const mutationDefaults = getDeleteCardsIdCardActionsIdActionCommentsMutationOptions<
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

export function getCardsIdCardAttachmentsQueryKey(
  params: Parameters<typeof client.cards>[0],
  options: Parameters<ReturnType<typeof client.cards>['attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}/attachments', params, keyArgs] as const
}

export function getCardsIdCardAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: Parameters<ReturnType<typeof client.cards>['attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdCardAttachmentsQueryKey>
  >({
    queryKey: getCardsIdCardAttachmentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .attachments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCardsIdCardAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['attachments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCardsIdCardAttachmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCardsIdCardAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['attachments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCardsIdCardAttachmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCardsIdCardAttachmentsMutationKey() {
  return ['cards', '/cards/{idCard}/attachments', 'POST'] as const
}

export function getPostCardsIdCardAttachmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['attachments']['post']>[0]
      options: Parameters<ReturnType<typeof client.cards>['attachments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsIdCardAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).attachments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCardsIdCardAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cards>['attachments']['post']>[0]
          options: Parameters<ReturnType<typeof client.cards>['attachments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCardsIdCardAttachmentsMutationOptions<TError, TOnMutateResult>(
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

export function getCardsIdCardAttachmentsIdAttachmentQueryKey(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['attachments']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}/attachments/{idAttachment}', params, params2, keyArgs] as const
}

export function getCardsIdCardAttachmentsIdAttachmentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['attachments']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdCardAttachmentsIdAttachmentQueryKey>
  >({
    queryKey: getCardsIdCardAttachmentsIdAttachmentQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .attachments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCardsIdCardAttachmentsIdAttachment<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['attachments']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardAttachmentsIdAttachmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCardsIdCardAttachmentsIdAttachmentQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCardsIdCardAttachmentsIdAttachment<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['attachments']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardAttachmentsIdAttachmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCardsIdCardAttachmentsIdAttachmentQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCardsIdCardAttachmentsIdAttachmentMutationKey() {
  return ['cards', '/cards/{idCard}/attachments/{idAttachment}', 'DELETE'] as const
}

export function getDeleteCardsIdCardAttachmentsIdAttachmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCardsIdCardAttachmentsIdAttachmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).attachments(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCardsIdCardAttachmentsIdAttachment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['attachments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']>[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']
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
  const mutationDefaults = getDeleteCardsIdCardAttachmentsIdAttachmentMutationOptions<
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

export function getCardsIdCardBoardQueryKey(
  params: Parameters<typeof client.cards>[0],
  options: Parameters<ReturnType<typeof client.cards>['board']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}/board', params, keyArgs] as const
}

export function getCardsIdCardBoardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: Parameters<ReturnType<typeof client.cards>['board']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['board']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdCardBoardQueryKey>
  >({
    queryKey: getCardsIdCardBoardQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .board.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCardsIdCardBoard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['board']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardBoardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['board']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCardsIdCardBoardQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCardsIdCardBoard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['board']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardBoardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['board']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCardsIdCardBoardQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCardsIdCardBoardFieldQueryKey(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['board']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.cards>['board']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}/board/{field}', params, params2, keyArgs] as const
}

export function getCardsIdCardBoardFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['board']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['board']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['board']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.cards>['board']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['board']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdCardBoardFieldQueryKey>
  >({
    queryKey: getCardsIdCardBoardFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .board(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCardsIdCardBoardField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['board']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['board']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['board']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['board']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardBoardFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.cards>['board']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCardsIdCardBoardFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCardsIdCardBoardField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['board']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['board']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['board']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['board']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardBoardFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.cards>['board']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCardsIdCardBoardFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCardsIdCardCheckItemStatesQueryKey(
  params: Parameters<typeof client.cards>[0],
  options: Parameters<ReturnType<typeof client.cards>['checkItemStates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}/checkItemStates', params, keyArgs] as const
}

export function getCardsIdCardCheckItemStatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checkItemStates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checkItemStates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: Parameters<ReturnType<typeof client.cards>['checkItemStates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['checkItemStates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdCardCheckItemStatesQueryKey>
  >({
    queryKey: getCardsIdCardCheckItemStatesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .checkItemStates.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCardsIdCardCheckItemStates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checkItemStates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checkItemStates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['checkItemStates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardCheckItemStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['checkItemStates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCardsIdCardCheckItemStatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCardsIdCardCheckItemStates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checkItemStates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checkItemStates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['checkItemStates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardCheckItemStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['checkItemStates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCardsIdCardCheckItemStatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCardsIdCardChecklistIdChecklistCurrentCheckItemIdCheckItemMutationKey() {
  return [
    'cards',
    '/cards/{idCard}/checklist/{idChecklistCurrent}/checkItem/{idCheckItem}',
    'PUT',
  ] as const
}

export function getPutCardsIdCardChecklistIdChecklistCurrentCheckItemIdCheckItemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checklist']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdCardChecklistIdChecklistCurrentCheckItemIdCheckItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .cards(params)
        .checklist(params2)
        .checkItem(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCardsIdCardChecklistIdChecklistCurrentCheckItemIdCheckItem<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checklist']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['put']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['put']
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
  const mutationDefaults =
    getPutCardsIdCardChecklistIdChecklistCurrentCheckItemIdCheckItemMutationOptions<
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

export function getPostCardsIdCardChecklistIdChecklistCheckItemMutationKey() {
  return ['cards', '/cards/{idCard}/checklist/{idChecklist}/checkItem', 'POST'] as const
}

export function getPostCardsIdCardChecklistIdChecklistCheckItemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checklist']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsIdCardChecklistIdChecklistCheckItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .cards(params)
        .checklist(params2)
        .checkItem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCardsIdCardChecklistIdChecklistCheckItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checklist']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']['post']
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
  const mutationDefaults = getPostCardsIdCardChecklistIdChecklistCheckItemMutationOptions<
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

export function getDeleteCardsIdCardChecklistIdChecklistCheckItemIdCheckItemMutationKey() {
  return [
    'cards',
    '/cards/{idCard}/checklist/{idChecklist}/checkItem/{idCheckItem}',
    'DELETE',
  ] as const
}

export function getDeleteCardsIdCardChecklistIdChecklistCheckItemIdCheckItemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checklist']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCardsIdCardChecklistIdChecklistCheckItemIdCheckItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .cards(params)
        .checklist(params2)
        .checkItem(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCardsIdCardChecklistIdChecklistCheckItemIdCheckItem<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checklist']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
            >['delete']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
            >['delete']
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
  const mutationDefaults =
    getDeleteCardsIdCardChecklistIdChecklistCheckItemIdCheckItemMutationOptions<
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

export function getPostCardsIdCardChecklistIdChecklistCheckItemIdCheckItemConvertToCardMutationKey() {
  return [
    'cards',
    '/cards/{idCard}/checklist/{idChecklist}/checkItem/{idCheckItem}/convertToCard',
    'POST',
  ] as const
}

export function getPostCardsIdCardChecklistIdChecklistCheckItemIdCheckItemConvertToCardMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
        >['convertToCard']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checklist']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
          >['convertToCard']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
        >['convertToCard']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
        >['convertToCard']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostCardsIdCardChecklistIdChecklistCheckItemIdCheckItemConvertToCardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .cards(params)
        .checklist(params2)
        .checkItem(params3)
        .convertToCard.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCardsIdCardChecklistIdChecklistCheckItemIdCheckItemConvertToCard<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
        >['convertToCard']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checklist']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
              >['convertToCard']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
            >['convertToCard']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
            >['convertToCard']['post']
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
  const mutationDefaults =
    getPostCardsIdCardChecklistIdChecklistCheckItemIdCheckItemConvertToCardMutationOptions<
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

export function getPutCardsIdCardChecklistIdChecklistCheckItemIdCheckItemNameMutationKey() {
  return [
    'cards',
    '/cards/{idCard}/checklist/{idChecklist}/checkItem/{idCheckItem}/name',
    'PUT',
  ] as const
}

export function getPutCardsIdCardChecklistIdChecklistCheckItemIdCheckItemNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
        >['name']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checklist']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
          >['name']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
        >['name']['put']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
        >['name']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdCardChecklistIdChecklistCheckItemIdCheckItemNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .cards(params)
        .checklist(params2)
        .checkItem(params3)
        .name.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCardsIdCardChecklistIdChecklistCheckItemIdCheckItemName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
        >['name']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checklist']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
              >['name']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
            >['name']['put']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
            >['name']['put']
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
  const mutationDefaults =
    getPutCardsIdCardChecklistIdChecklistCheckItemIdCheckItemNameMutationOptions<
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

export function getPutCardsIdCardChecklistIdChecklistCheckItemIdCheckItemPosMutationKey() {
  return [
    'cards',
    '/cards/{idCard}/checklist/{idChecklist}/checkItem/{idCheckItem}/pos',
    'PUT',
  ] as const
}

export function getPutCardsIdCardChecklistIdChecklistCheckItemIdCheckItemPosMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
        >['pos']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checklist']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
          >['pos']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
        >['pos']['put']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
        >['pos']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdCardChecklistIdChecklistCheckItemIdCheckItemPosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .cards(params)
        .checklist(params2)
        .checkItem(params3)
        .pos.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCardsIdCardChecklistIdChecklistCheckItemIdCheckItemPos<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
        >['pos']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checklist']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
              >['pos']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
            >['pos']['put']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
            >['pos']['put']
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
  const mutationDefaults =
    getPutCardsIdCardChecklistIdChecklistCheckItemIdCheckItemPosMutationOptions<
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

export function getPutCardsIdCardChecklistIdChecklistCheckItemIdCheckItemStateMutationKey() {
  return [
    'cards',
    '/cards/{idCard}/checklist/{idChecklist}/checkItem/{idCheckItem}/state',
    'PUT',
  ] as const
}

export function getPutCardsIdCardChecklistIdChecklistCheckItemIdCheckItemStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
        >['state']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checklist']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
          >['state']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
        >['state']['put']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
        >['state']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdCardChecklistIdChecklistCheckItemIdCheckItemStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .cards(params)
        .checklist(params2)
        .checkItem(params3)
        .state.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCardsIdCardChecklistIdChecklistCheckItemIdCheckItemState<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
        >['state']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checklist']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
              >['state']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
            >['state']['put']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
            >['state']['put']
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
  const mutationDefaults =
    getPutCardsIdCardChecklistIdChecklistCheckItemIdCheckItemStateMutationOptions<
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

export function getCardsIdCardChecklistsQueryKey(
  params: Parameters<typeof client.cards>[0],
  options: Parameters<ReturnType<typeof client.cards>['checklists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}/checklists', params, keyArgs] as const
}

export function getCardsIdCardChecklistsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: Parameters<ReturnType<typeof client.cards>['checklists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdCardChecklistsQueryKey>
  >({
    queryKey: getCardsIdCardChecklistsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .checklists.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCardsIdCardChecklists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardChecklistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['checklists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCardsIdCardChecklistsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCardsIdCardChecklists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardChecklistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['checklists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCardsIdCardChecklistsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCardsIdCardChecklistsMutationKey() {
  return ['cards', '/cards/{idCard}/checklists', 'POST'] as const
}

export function getPostCardsIdCardChecklistsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['checklists']['post']>[0]
      options: Parameters<ReturnType<typeof client.cards>['checklists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsIdCardChecklistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).checklists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCardsIdCardChecklists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cards>['checklists']['post']>[0]
          options: Parameters<ReturnType<typeof client.cards>['checklists']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCardsIdCardChecklistsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteCardsIdCardChecklistsIdChecklistMutationKey() {
  return ['cards', '/cards/{idCard}/checklists/{idChecklist}', 'DELETE'] as const
}

export function getDeleteCardsIdCardChecklistsIdChecklistMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checklists']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCardsIdCardChecklistsIdChecklistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).checklists(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCardsIdCardChecklistsIdChecklist<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checklists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']>[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']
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
  const mutationDefaults = getDeleteCardsIdCardChecklistsIdChecklistMutationOptions<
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

export function getPutCardsIdCardClosedMutationKey() {
  return ['cards', '/cards/{idCard}/closed', 'PUT'] as const
}

export function getPutCardsIdCardClosedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['closed']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['closed']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['closed']['put']>[0]
      options: Parameters<ReturnType<typeof client.cards>['closed']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdCardClosedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).closed.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCardsIdCardClosed<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['closed']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['closed']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cards>['closed']['put']>[0]
          options: Parameters<ReturnType<typeof client.cards>['closed']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCardsIdCardClosedMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCardsIdCardDescMutationKey() {
  return ['cards', '/cards/{idCard}/desc', 'PUT'] as const
}

export function getPutCardsIdCardDescMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['desc']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['desc']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['desc']['put']>[0]
      options: Parameters<ReturnType<typeof client.cards>['desc']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdCardDescMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).desc.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCardsIdCardDesc<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['desc']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['desc']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cards>['desc']['put']>[0]
          options: Parameters<ReturnType<typeof client.cards>['desc']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCardsIdCardDescMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCardsIdCardDueMutationKey() {
  return ['cards', '/cards/{idCard}/due', 'PUT'] as const
}

export function getPutCardsIdCardDueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['due']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['due']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['due']['put']>[0]
      options: Parameters<ReturnType<typeof client.cards>['due']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdCardDueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).due.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCardsIdCardDue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['due']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['due']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cards>['due']['put']>[0]
          options: Parameters<ReturnType<typeof client.cards>['due']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCardsIdCardDueMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCardsIdCardIdAttachmentCoverMutationKey() {
  return ['cards', '/cards/{idCard}/idAttachmentCover', 'PUT'] as const
}

export function getPutCardsIdCardIdAttachmentCoverMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['idAttachmentCover']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['idAttachmentCover']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['idAttachmentCover']['put']>[0]
      options: Parameters<ReturnType<typeof client.cards>['idAttachmentCover']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdCardIdAttachmentCoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).idAttachmentCover.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCardsIdCardIdAttachmentCover<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['idAttachmentCover']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['idAttachmentCover']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cards>['idAttachmentCover']['put']>[0]
          options: Parameters<ReturnType<typeof client.cards>['idAttachmentCover']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCardsIdCardIdAttachmentCoverMutationOptions<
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

export function getPutCardsIdCardIdBoardMutationKey() {
  return ['cards', '/cards/{idCard}/idBoard', 'PUT'] as const
}

export function getPutCardsIdCardIdBoardMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['idBoard']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['idBoard']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['idBoard']['put']>[0]
      options: Parameters<ReturnType<typeof client.cards>['idBoard']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdCardIdBoardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).idBoard.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCardsIdCardIdBoard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['idBoard']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['idBoard']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cards>['idBoard']['put']>[0]
          options: Parameters<ReturnType<typeof client.cards>['idBoard']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCardsIdCardIdBoardMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCardsIdCardIdLabelsMutationKey() {
  return ['cards', '/cards/{idCard}/idLabels', 'POST'] as const
}

export function getPostCardsIdCardIdLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['idLabels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['idLabels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['idLabels']['post']>[0]
      options: Parameters<ReturnType<typeof client.cards>['idLabels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsIdCardIdLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).idLabels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCardsIdCardIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['idLabels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['idLabels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cards>['idLabels']['post']>[0]
          options: Parameters<ReturnType<typeof client.cards>['idLabels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCardsIdCardIdLabelsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteCardsIdCardIdLabelsIdLabelMutationKey() {
  return ['cards', '/cards/{idCard}/idLabels/{idLabel}', 'DELETE'] as const
}

export function getDeleteCardsIdCardIdLabelsIdLabelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['idLabels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCardsIdCardIdLabelsIdLabelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).idLabels(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCardsIdCardIdLabelsIdLabel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['idLabels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCardsIdCardIdLabelsIdLabelMutationOptions<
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

export function getPutCardsIdCardIdListMutationKey() {
  return ['cards', '/cards/{idCard}/idList', 'PUT'] as const
}

export function getPutCardsIdCardIdListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['idList']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['idList']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['idList']['put']>[0]
      options: Parameters<ReturnType<typeof client.cards>['idList']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdCardIdListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).idList.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCardsIdCardIdList<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['idList']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['idList']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cards>['idList']['put']>[0]
          options: Parameters<ReturnType<typeof client.cards>['idList']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCardsIdCardIdListMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCardsIdCardIdMembersMutationKey() {
  return ['cards', '/cards/{idCard}/idMembers', 'PUT'] as const
}

export function getPutCardsIdCardIdMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['idMembers']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['idMembers']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['idMembers']['put']>[0]
      options: Parameters<ReturnType<typeof client.cards>['idMembers']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdCardIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).idMembers.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCardsIdCardIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['idMembers']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['idMembers']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cards>['idMembers']['put']>[0]
          options: Parameters<ReturnType<typeof client.cards>['idMembers']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCardsIdCardIdMembersMutationOptions<TError, TOnMutateResult>(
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

export function getPostCardsIdCardIdMembersMutationKey() {
  return ['cards', '/cards/{idCard}/idMembers', 'POST'] as const
}

export function getPostCardsIdCardIdMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['idMembers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['idMembers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['idMembers']['post']>[0]
      options: Parameters<ReturnType<typeof client.cards>['idMembers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsIdCardIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).idMembers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCardsIdCardIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['idMembers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['idMembers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cards>['idMembers']['post']>[0]
          options: Parameters<ReturnType<typeof client.cards>['idMembers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCardsIdCardIdMembersMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteCardsIdCardIdMembersIdMemberMutationKey() {
  return ['cards', '/cards/{idCard}/idMembers/{idMember}', 'DELETE'] as const
}

export function getDeleteCardsIdCardIdMembersIdMemberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['idMembers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCardsIdCardIdMembersIdMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).idMembers(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCardsIdCardIdMembersIdMember<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['idMembers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCardsIdCardIdMembersIdMemberMutationOptions<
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

export function getPutCardsIdCardLabelsMutationKey() {
  return ['cards', '/cards/{idCard}/labels', 'PUT'] as const
}

export function getPutCardsIdCardLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['labels']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['labels']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['labels']['put']>[0]
      options: Parameters<ReturnType<typeof client.cards>['labels']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdCardLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).labels.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCardsIdCardLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['labels']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['labels']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cards>['labels']['put']>[0]
          options: Parameters<ReturnType<typeof client.cards>['labels']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCardsIdCardLabelsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCardsIdCardLabelsMutationKey() {
  return ['cards', '/cards/{idCard}/labels', 'POST'] as const
}

export function getPostCardsIdCardLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['labels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['labels']['post']>[0]
      options: Parameters<ReturnType<typeof client.cards>['labels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsIdCardLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCardsIdCardLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['labels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cards>['labels']['post']>[0]
          options: Parameters<ReturnType<typeof client.cards>['labels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCardsIdCardLabelsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCardsIdCardLabelsColorMutationKey() {
  return ['cards', '/cards/{idCard}/labels/{color}', 'DELETE'] as const
}

export function getDeleteCardsIdCardLabelsColorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['labels']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['labels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['labels']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.cards>['labels']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.cards>['labels']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCardsIdCardLabelsColorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).labels(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCardsIdCardLabelsColor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['labels']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['labels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['labels']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.cards>['labels']>['delete']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.cards>['labels']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCardsIdCardLabelsColorMutationOptions<TError, TOnMutateResult>(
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

export function getCardsIdCardListQueryKey(
  params: Parameters<typeof client.cards>[0],
  options: Parameters<ReturnType<typeof client.cards>['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}/list', params, keyArgs] as const
}

export function getCardsIdCardListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: Parameters<ReturnType<typeof client.cards>['list']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdCardListQueryKey>
  >({
    queryKey: getCardsIdCardListQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .list.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCardsIdCardList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCardsIdCardListQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCardsIdCardList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCardsIdCardListQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCardsIdCardListFieldQueryKey(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['list']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.cards>['list']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}/list/{field}', params, params2, keyArgs] as const
}

export function getCardsIdCardListFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['list']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['list']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['list']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.cards>['list']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['list']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdCardListFieldQueryKey>
  >({
    queryKey: getCardsIdCardListFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .list(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCardsIdCardListField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['list']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['list']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['list']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['list']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardListFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.cards>['list']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCardsIdCardListFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCardsIdCardListField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['list']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['list']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['list']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['list']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardListFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.cards>['list']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCardsIdCardListFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCardsIdCardMarkAssociatedNotificationsReadMutationKey() {
  return ['cards', '/cards/{idCard}/markAssociatedNotificationsRead', 'POST'] as const
}

export function getPostCardsIdCardMarkAssociatedNotificationsReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsIdCardMarkAssociatedNotificationsReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .cards(params)
        .markAssociatedNotificationsRead.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCardsIdCardMarkAssociatedNotificationsRead<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']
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
  const mutationDefaults = getPostCardsIdCardMarkAssociatedNotificationsReadMutationOptions<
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

export function getCardsIdCardMembersQueryKey(
  params: Parameters<typeof client.cards>[0],
  options: Parameters<ReturnType<typeof client.cards>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}/members', params, keyArgs] as const
}

export function getCardsIdCardMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: Parameters<ReturnType<typeof client.cards>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdCardMembersQueryKey>
  >({
    queryKey: getCardsIdCardMembersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .members.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCardsIdCardMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCardsIdCardMembersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCardsIdCardMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCardsIdCardMembersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCardsIdCardMembersVotedQueryKey(
  params: Parameters<typeof client.cards>[0],
  options: Parameters<ReturnType<typeof client.cards>['membersVoted']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}/membersVoted', params, keyArgs] as const
}

export function getCardsIdCardMembersVotedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: Parameters<ReturnType<typeof client.cards>['membersVoted']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdCardMembersVotedQueryKey>
  >({
    queryKey: getCardsIdCardMembersVotedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .membersVoted.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCardsIdCardMembersVoted<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardMembersVotedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['membersVoted']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCardsIdCardMembersVotedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCardsIdCardMembersVoted<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardMembersVotedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['membersVoted']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCardsIdCardMembersVotedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCardsIdCardMembersVotedMutationKey() {
  return ['cards', '/cards/{idCard}/membersVoted', 'POST'] as const
}

export function getPostCardsIdCardMembersVotedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['membersVoted']['post']>[0]
      options: Parameters<ReturnType<typeof client.cards>['membersVoted']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsIdCardMembersVotedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).membersVoted.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCardsIdCardMembersVoted<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cards>['membersVoted']['post']>[0]
          options: Parameters<ReturnType<typeof client.cards>['membersVoted']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCardsIdCardMembersVotedMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteCardsIdCardMembersVotedIdMemberMutationKey() {
  return ['cards', '/cards/{idCard}/membersVoted/{idMember}', 'DELETE'] as const
}

export function getDeleteCardsIdCardMembersVotedIdMemberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['membersVoted']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCardsIdCardMembersVotedIdMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).membersVoted(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCardsIdCardMembersVotedIdMember<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['membersVoted']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']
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
  const mutationDefaults = getDeleteCardsIdCardMembersVotedIdMemberMutationOptions<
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

export function getPutCardsIdCardNameMutationKey() {
  return ['cards', '/cards/{idCard}/name', 'PUT'] as const
}

export function getPutCardsIdCardNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['name']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['name']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['name']['put']>[0]
      options: Parameters<ReturnType<typeof client.cards>['name']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdCardNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).name.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCardsIdCardName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['name']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['name']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cards>['name']['put']>[0]
          options: Parameters<ReturnType<typeof client.cards>['name']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCardsIdCardNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCardsIdCardPosMutationKey() {
  return ['cards', '/cards/{idCard}/pos', 'PUT'] as const
}

export function getPutCardsIdCardPosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['pos']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['pos']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['pos']['put']>[0]
      options: Parameters<ReturnType<typeof client.cards>['pos']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdCardPosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).pos.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCardsIdCardPos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['pos']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['pos']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cards>['pos']['put']>[0]
          options: Parameters<ReturnType<typeof client.cards>['pos']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCardsIdCardPosMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCardsIdCardStickersQueryKey(
  params: Parameters<typeof client.cards>[0],
  options: Parameters<ReturnType<typeof client.cards>['stickers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}/stickers', params, keyArgs] as const
}

export function getCardsIdCardStickersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: Parameters<ReturnType<typeof client.cards>['stickers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdCardStickersQueryKey>
  >({
    queryKey: getCardsIdCardStickersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .stickers.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCardsIdCardStickers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardStickersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['stickers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCardsIdCardStickersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCardsIdCardStickers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardStickersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['stickers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCardsIdCardStickersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCardsIdCardStickersMutationKey() {
  return ['cards', '/cards/{idCard}/stickers', 'POST'] as const
}

export function getPostCardsIdCardStickersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['stickers']['post']>[0]
      options: Parameters<ReturnType<typeof client.cards>['stickers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsIdCardStickersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).stickers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCardsIdCardStickers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cards>['stickers']['post']>[0]
          options: Parameters<ReturnType<typeof client.cards>['stickers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCardsIdCardStickersMutationOptions<TError, TOnMutateResult>(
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

export function getCardsIdCardStickersIdStickerQueryKey(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['stickers']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}/stickers/{idSticker}', params, params2, keyArgs] as const
}

export function getCardsIdCardStickersIdStickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['stickers']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdCardStickersIdStickerQueryKey>
  >({
    queryKey: getCardsIdCardStickersIdStickerQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .stickers(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCardsIdCardStickersIdSticker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['stickers']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardStickersIdStickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCardsIdCardStickersIdStickerQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCardsIdCardStickersIdSticker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['stickers']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardStickersIdStickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCardsIdCardStickersIdStickerQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCardsIdCardStickersIdStickerMutationKey() {
  return ['cards', '/cards/{idCard}/stickers/{idSticker}', 'PUT'] as const
}

export function getPutCardsIdCardStickersIdStickerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['stickers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdCardStickersIdStickerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).stickers(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCardsIdCardStickersIdSticker<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['stickers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCardsIdCardStickersIdStickerMutationOptions<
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

export function getDeleteCardsIdCardStickersIdStickerMutationKey() {
  return ['cards', '/cards/{idCard}/stickers/{idSticker}', 'DELETE'] as const
}

export function getDeleteCardsIdCardStickersIdStickerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['stickers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCardsIdCardStickersIdStickerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).stickers(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCardsIdCardStickersIdSticker<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['stickers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCardsIdCardStickersIdStickerMutationOptions<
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

export function getPutCardsIdCardSubscribedMutationKey() {
  return ['cards', '/cards/{idCard}/subscribed', 'PUT'] as const
}

export function getPutCardsIdCardSubscribedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['subscribed']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['subscribed']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['subscribed']['put']>[0]
      options: Parameters<ReturnType<typeof client.cards>['subscribed']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdCardSubscribedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).subscribed.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCardsIdCardSubscribed<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['subscribed']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['subscribed']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cards>['subscribed']['put']>[0]
          options: Parameters<ReturnType<typeof client.cards>['subscribed']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCardsIdCardSubscribedMutationOptions<TError, TOnMutateResult>(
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

export function getCardsIdCardFieldQueryKey(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.cards>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}/{field}', params, params2, keyArgs] as const
}

export function getCardsIdCardFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.cards>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdCardFieldQueryKey>
  >({
    queryKey: getCardsIdCardFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCardsIdCardField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.cards>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCardsIdCardFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCardsIdCardField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCardFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.cards>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCardsIdCardFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostChecklistsMutationKey() {
  return ['checklists', '/checklists', 'POST'] as const
}

export function getPostChecklistsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.checklists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.checklists.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.checklists.post>[0]
      options: Parameters<typeof client.checklists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChecklistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checklists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChecklists<
  TError = Exclude<Awaited<ReturnType<typeof client.checklists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.checklists.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.checklists.post>[0]
          options: Parameters<typeof client.checklists.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChecklistsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChecklistsIdChecklistQueryKey(
  params: Parameters<typeof client.checklists>[0],
  options: Parameters<ReturnType<typeof client.checklists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['checklists', '/checklists/{idChecklist}', params, keyArgs] as const
}

export function getChecklistsIdChecklistQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.checklists>[0],
  options: Parameters<ReturnType<typeof client.checklists>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChecklistsIdChecklistQueryKey>
  >({
    queryKey: getChecklistsIdChecklistQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .checklists(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChecklistsIdChecklist<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.checklists>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecklistsIdChecklistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.checklists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getChecklistsIdChecklistQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChecklistsIdChecklist<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.checklists>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecklistsIdChecklistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.checklists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getChecklistsIdChecklistQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutChecklistsIdChecklistMutationKey() {
  return ['checklists', '/checklists/{idChecklist}', 'PUT'] as const
}

export function getPutChecklistsIdChecklistMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checklists>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.checklists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.checklists>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.checklists>['put']>[0]
      options: Parameters<ReturnType<typeof client.checklists>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChecklistsIdChecklistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checklists(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChecklistsIdChecklist<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checklists>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.checklists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checklists>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.checklists>['put']>[0]
          options: Parameters<ReturnType<typeof client.checklists>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChecklistsIdChecklistMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteChecklistsIdChecklistMutationKey() {
  return ['checklists', '/checklists/{idChecklist}', 'DELETE'] as const
}

export function getDeleteChecklistsIdChecklistMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.checklists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.checklists>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.checklists>['delete']>[0]
      options: Parameters<ReturnType<typeof client.checklists>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChecklistsIdChecklistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checklists(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChecklistsIdChecklist<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.checklists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checklists>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.checklists>['delete']>[0]
          options: Parameters<ReturnType<typeof client.checklists>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteChecklistsIdChecklistMutationOptions<TError, TOnMutateResult>(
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

export function getChecklistsIdChecklistBoardQueryKey(
  params: Parameters<typeof client.checklists>[0],
  options: Parameters<ReturnType<typeof client.checklists>['board']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['checklists', '/checklists/{idChecklist}/board', params, keyArgs] as const
}

export function getChecklistsIdChecklistBoardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  options: Parameters<ReturnType<typeof client.checklists>['board']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.checklists>['board']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChecklistsIdChecklistBoardQueryKey>
  >({
    queryKey: getChecklistsIdChecklistBoardQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .checklists(params)
        .board.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChecklistsIdChecklistBoard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checklists>['board']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecklistsIdChecklistBoardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.checklists>['board']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getChecklistsIdChecklistBoardQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChecklistsIdChecklistBoard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checklists>['board']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecklistsIdChecklistBoardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.checklists>['board']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getChecklistsIdChecklistBoardQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getChecklistsIdChecklistBoardFieldQueryKey(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>['board']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.checklists>['board']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'checklists',
    '/checklists/{idChecklist}/board/{field}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getChecklistsIdChecklistBoardFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['board']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['board']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>['board']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.checklists>['board']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['board']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChecklistsIdChecklistBoardFieldQueryKey>
  >({
    queryKey: getChecklistsIdChecklistBoardFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .checklists(params)
        .board(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChecklistsIdChecklistBoardField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['board']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['board']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>['board']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['board']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecklistsIdChecklistBoardFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.checklists>['board']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getChecklistsIdChecklistBoardFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChecklistsIdChecklistBoardField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['board']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['board']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>['board']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['board']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecklistsIdChecklistBoardFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.checklists>['board']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getChecklistsIdChecklistBoardFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getChecklistsIdChecklistCardsQueryKey(
  params: Parameters<typeof client.checklists>[0],
  options: Parameters<ReturnType<typeof client.checklists>['cards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['checklists', '/checklists/{idChecklist}/cards', params, keyArgs] as const
}

export function getChecklistsIdChecklistCardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['cards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  options: Parameters<ReturnType<typeof client.checklists>['cards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.checklists>['cards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChecklistsIdChecklistCardsQueryKey>
  >({
    queryKey: getChecklistsIdChecklistCardsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .checklists(params)
        .cards.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChecklistsIdChecklistCards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['cards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checklists>['cards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecklistsIdChecklistCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.checklists>['cards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getChecklistsIdChecklistCardsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChecklistsIdChecklistCards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['cards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checklists>['cards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecklistsIdChecklistCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.checklists>['cards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getChecklistsIdChecklistCardsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getChecklistsIdChecklistCardsFilterQueryKey(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>['cards']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.checklists>['cards']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'checklists',
    '/checklists/{idChecklist}/cards/{filter}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getChecklistsIdChecklistCardsFilterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>['cards']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.checklists>['cards']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['cards']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChecklistsIdChecklistCardsFilterQueryKey>
  >({
    queryKey: getChecklistsIdChecklistCardsFilterQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .checklists(params)
        .cards(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChecklistsIdChecklistCardsFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>['cards']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['cards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecklistsIdChecklistCardsFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.checklists>['cards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getChecklistsIdChecklistCardsFilterQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChecklistsIdChecklistCardsFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>['cards']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['cards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecklistsIdChecklistCardsFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.checklists>['cards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getChecklistsIdChecklistCardsFilterQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getChecklistsIdChecklistCheckItemsQueryKey(
  params: Parameters<typeof client.checklists>[0],
  options: Parameters<ReturnType<typeof client.checklists>['checkItems']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['checklists', '/checklists/{idChecklist}/checkItems', params, keyArgs] as const
}

export function getChecklistsIdChecklistCheckItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  options: Parameters<ReturnType<typeof client.checklists>['checkItems']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChecklistsIdChecklistCheckItemsQueryKey>
  >({
    queryKey: getChecklistsIdChecklistCheckItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .checklists(params)
        .checkItems.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChecklistsIdChecklistCheckItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecklistsIdChecklistCheckItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.checklists>['checkItems']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getChecklistsIdChecklistCheckItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChecklistsIdChecklistCheckItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecklistsIdChecklistCheckItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.checklists>['checkItems']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getChecklistsIdChecklistCheckItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostChecklistsIdChecklistCheckItemsMutationKey() {
  return ['checklists', '/checklists/{idChecklist}/checkItems', 'POST'] as const
}

export function getPostChecklistsIdChecklistCheckItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.checklists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.checklists>['checkItems']['post']>[0]
      options: Parameters<ReturnType<typeof client.checklists>['checkItems']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChecklistsIdChecklistCheckItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checklists(params).checkItems.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChecklistsIdChecklistCheckItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.checklists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.checklists>['checkItems']['post']>[0]
          options: Parameters<ReturnType<typeof client.checklists>['checkItems']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChecklistsIdChecklistCheckItemsMutationOptions<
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

export function getChecklistsIdChecklistCheckItemsIdCheckItemQueryKey(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>['checkItems']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'checklists',
    '/checklists/{idChecklist}/checkItems/{idCheckItem}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getChecklistsIdChecklistCheckItemsIdCheckItemQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>['checkItems']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChecklistsIdChecklistCheckItemsIdCheckItemQueryKey>
  >({
    queryKey: getChecklistsIdChecklistCheckItemsIdCheckItemQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .checklists(params)
        .checkItems(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChecklistsIdChecklistCheckItemsIdCheckItem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>['checkItems']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecklistsIdChecklistCheckItemsIdCheckItemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getChecklistsIdChecklistCheckItemsIdCheckItemQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChecklistsIdChecklistCheckItemsIdCheckItem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>['checkItems']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecklistsIdChecklistCheckItemsIdCheckItemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getChecklistsIdChecklistCheckItemsIdCheckItemQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteChecklistsIdChecklistCheckItemsIdCheckItemMutationKey() {
  return ['checklists', '/checklists/{idChecklist}/checkItems/{idCheckItem}', 'DELETE'] as const
}

export function getDeleteChecklistsIdChecklistCheckItemsIdCheckItemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>['checkItems']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChecklistsIdChecklistCheckItemsIdCheckItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .checklists(params)
        .checkItems(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChecklistsIdChecklistCheckItemsIdCheckItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>['checkItems']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']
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
  const mutationDefaults = getDeleteChecklistsIdChecklistCheckItemsIdCheckItemMutationOptions<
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

export function getPutChecklistsIdChecklistIdCardMutationKey() {
  return ['checklists', '/checklists/{idChecklist}/idCard', 'PUT'] as const
}

export function getPutChecklistsIdChecklistIdCardMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['idCard']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.checklists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.checklists>['idCard']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.checklists>['idCard']['put']>[0]
      options: Parameters<ReturnType<typeof client.checklists>['idCard']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChecklistsIdChecklistIdCardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checklists(params).idCard.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChecklistsIdChecklistIdCard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['idCard']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.checklists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checklists>['idCard']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.checklists>['idCard']['put']>[0]
          options: Parameters<ReturnType<typeof client.checklists>['idCard']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChecklistsIdChecklistIdCardMutationOptions<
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

export function getPutChecklistsIdChecklistNameMutationKey() {
  return ['checklists', '/checklists/{idChecklist}/name', 'PUT'] as const
}

export function getPutChecklistsIdChecklistNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['name']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.checklists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.checklists>['name']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.checklists>['name']['put']>[0]
      options: Parameters<ReturnType<typeof client.checklists>['name']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChecklistsIdChecklistNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checklists(params).name.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChecklistsIdChecklistName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['name']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.checklists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checklists>['name']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.checklists>['name']['put']>[0]
          options: Parameters<ReturnType<typeof client.checklists>['name']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChecklistsIdChecklistNameMutationOptions<TError, TOnMutateResult>(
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

export function getPutChecklistsIdChecklistPosMutationKey() {
  return ['checklists', '/checklists/{idChecklist}/pos', 'PUT'] as const
}

export function getPutChecklistsIdChecklistPosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['pos']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.checklists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.checklists>['pos']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.checklists>['pos']['put']>[0]
      options: Parameters<ReturnType<typeof client.checklists>['pos']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChecklistsIdChecklistPosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checklists(params).pos.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChecklistsIdChecklistPos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['pos']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.checklists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checklists>['pos']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.checklists>['pos']['put']>[0]
          options: Parameters<ReturnType<typeof client.checklists>['pos']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChecklistsIdChecklistPosMutationOptions<TError, TOnMutateResult>(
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

export function getChecklistsIdChecklistFieldQueryKey(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.checklists>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['checklists', '/checklists/{idChecklist}/{field}', params, params2, keyArgs] as const
}

export function getChecklistsIdChecklistFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.checklists>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChecklistsIdChecklistFieldQueryKey>
  >({
    queryKey: getChecklistsIdChecklistFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .checklists(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChecklistsIdChecklistField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecklistsIdChecklistFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.checklists>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getChecklistsIdChecklistFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChecklistsIdChecklistField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecklistsIdChecklistFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.checklists>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getChecklistsIdChecklistFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLabelsMutationKey() {
  return ['labels', '/labels', 'POST'] as const
}

export function getPostLabelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.labels.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.labels.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.labels.post>[0]
      options: Parameters<typeof client.labels.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLabels<
  TError = Exclude<Awaited<ReturnType<typeof client.labels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.labels.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.labels.post>[0]
          options: Parameters<typeof client.labels.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLabelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLabelsIdLabelQueryKey(
  params: Parameters<typeof client.labels>[0],
  options: Parameters<ReturnType<typeof client.labels>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['labels', '/labels/{idLabel}', params, keyArgs] as const
}

export function getLabelsIdLabelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.labels>[0],
  options: Parameters<ReturnType<typeof client.labels>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLabelsIdLabelQueryKey>
  >({
    queryKey: getLabelsIdLabelQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .labels(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLabelsIdLabel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.labels>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLabelsIdLabelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.labels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getLabelsIdLabelQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLabelsIdLabel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.labels>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLabelsIdLabelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.labels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getLabelsIdLabelQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutLabelsIdLabelMutationKey() {
  return ['labels', '/labels/{idLabel}', 'PUT'] as const
}

export function getPutLabelsIdLabelMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.labels>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.labels>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.labels>['put']>[0]
      options: Parameters<ReturnType<typeof client.labels>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLabelsIdLabelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.labels(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLabelsIdLabel<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.labels>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.labels>['put']>[0]
          options: Parameters<ReturnType<typeof client.labels>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutLabelsIdLabelMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteLabelsIdLabelMutationKey() {
  return ['labels', '/labels/{idLabel}', 'DELETE'] as const
}

export function getDeleteLabelsIdLabelMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.labels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.labels>['delete']>[0]
      options: Parameters<ReturnType<typeof client.labels>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLabelsIdLabelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.labels(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLabelsIdLabel<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.labels>['delete']>[0]
          options: Parameters<ReturnType<typeof client.labels>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLabelsIdLabelMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLabelsIdLabelBoardQueryKey(
  params: Parameters<typeof client.labels>[0],
  options: Parameters<ReturnType<typeof client.labels>['board']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['labels', '/labels/{idLabel}/board', params, keyArgs] as const
}

export function getLabelsIdLabelBoardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.labels>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.labels>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.labels>[0],
  options: Parameters<ReturnType<typeof client.labels>['board']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.labels>['board']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLabelsIdLabelBoardQueryKey>
  >({
    queryKey: getLabelsIdLabelBoardQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .labels(params)
        .board.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLabelsIdLabelBoard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.labels>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.labels>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.labels>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.labels>['board']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLabelsIdLabelBoardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.labels>['board']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getLabelsIdLabelBoardQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLabelsIdLabelBoard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.labels>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.labels>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.labels>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.labels>['board']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLabelsIdLabelBoardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.labels>['board']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getLabelsIdLabelBoardQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLabelsIdLabelBoardFieldQueryKey(
  params: Parameters<typeof client.labels>[0],
  params2: Parameters<ReturnType<typeof client.labels>['board']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.labels>['board']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['labels', '/labels/{idLabel}/board/{field}', params, params2, keyArgs] as const
}

export function getLabelsIdLabelBoardFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels>['board']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels>['board']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.labels>[0],
  params2: Parameters<ReturnType<typeof client.labels>['board']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.labels>['board']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels>['board']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLabelsIdLabelBoardFieldQueryKey>
  >({
    queryKey: getLabelsIdLabelBoardFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .labels(params)
        .board(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLabelsIdLabelBoardField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels>['board']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels>['board']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.labels>[0],
  params2: Parameters<ReturnType<typeof client.labels>['board']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels>['board']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLabelsIdLabelBoardFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.labels>['board']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getLabelsIdLabelBoardFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLabelsIdLabelBoardField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels>['board']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels>['board']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.labels>[0],
  params2: Parameters<ReturnType<typeof client.labels>['board']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels>['board']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLabelsIdLabelBoardFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.labels>['board']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getLabelsIdLabelBoardFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutLabelsIdLabelColorMutationKey() {
  return ['labels', '/labels/{idLabel}/color', 'PUT'] as const
}

export function getPutLabelsIdLabelColorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.labels>['color']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.labels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.labels>['color']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.labels>['color']['put']>[0]
      options: Parameters<ReturnType<typeof client.labels>['color']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLabelsIdLabelColorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.labels(params).color.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLabelsIdLabelColor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.labels>['color']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.labels>['color']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.labels>['color']['put']>[0]
          options: Parameters<ReturnType<typeof client.labels>['color']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutLabelsIdLabelColorMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutLabelsIdLabelNameMutationKey() {
  return ['labels', '/labels/{idLabel}/name', 'PUT'] as const
}

export function getPutLabelsIdLabelNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.labels>['name']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.labels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.labels>['name']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.labels>['name']['put']>[0]
      options: Parameters<ReturnType<typeof client.labels>['name']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLabelsIdLabelNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.labels(params).name.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLabelsIdLabelName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.labels>['name']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.labels>['name']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.labels>['name']['put']>[0]
          options: Parameters<ReturnType<typeof client.labels>['name']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutLabelsIdLabelNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListsMutationKey() {
  return ['lists', '/lists', 'POST'] as const
}

export function getPostListsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.lists.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.lists.post>[0]
      options: Parameters<typeof client.lists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLists<
  TError = Exclude<Awaited<ReturnType<typeof client.lists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.lists.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.lists.post>[0]
          options: Parameters<typeof client.lists.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getListsIdListQueryKey(
  params: Parameters<typeof client.lists>[0],
  options: Parameters<ReturnType<typeof client.lists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lists', '/lists/{idList}', params, keyArgs] as const
}

export function getListsIdListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lists>[0],
  options: Parameters<ReturnType<typeof client.lists>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListsIdListQueryKey>
  >({
    queryKey: getListsIdListQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lists(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useListsIdList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lists>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getListsIdListQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListsIdList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lists>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getListsIdListQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutListsIdListMutationKey() {
  return ['lists', '/lists/{idList}', 'PUT'] as const
}

export function getPutListsIdListMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.lists>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.lists>['put']>[0]
      options: Parameters<ReturnType<typeof client.lists>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutListsIdListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutListsIdList<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.lists>['put']>[0]
          options: Parameters<ReturnType<typeof client.lists>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutListsIdListMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getListsIdListActionsQueryKey(
  params: Parameters<typeof client.lists>[0],
  options: Parameters<ReturnType<typeof client.lists>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lists', '/lists/{idList}/actions', params, keyArgs] as const
}

export function getListsIdListActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options: Parameters<ReturnType<typeof client.lists>['actions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListsIdListActionsQueryKey>
  >({
    queryKey: getListsIdListActionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lists(params)
        .actions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useListsIdListActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdListActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.lists>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getListsIdListActionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListsIdListActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdListActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.lists>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getListsIdListActionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostListsIdListArchiveAllCardsMutationKey() {
  return ['lists', '/lists/{idList}/archiveAllCards', 'POST'] as const
}

export function getPostListsIdListArchiveAllCardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['archiveAllCards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.lists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['archiveAllCards']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.lists>['archiveAllCards']['post']>[0]
      options: Parameters<ReturnType<typeof client.lists>['archiveAllCards']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListsIdListArchiveAllCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(params).archiveAllCards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListsIdListArchiveAllCards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['archiveAllCards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['archiveAllCards']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.lists>['archiveAllCards']['post']>[0]
          options: Parameters<ReturnType<typeof client.lists>['archiveAllCards']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListsIdListArchiveAllCardsMutationOptions<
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

export function getListsIdListBoardQueryKey(
  params: Parameters<typeof client.lists>[0],
  options: Parameters<ReturnType<typeof client.lists>['board']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lists', '/lists/{idList}/board', params, keyArgs] as const
}

export function getListsIdListBoardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options: Parameters<ReturnType<typeof client.lists>['board']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['board']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListsIdListBoardQueryKey>
  >({
    queryKey: getListsIdListBoardQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lists(params)
        .board.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useListsIdListBoard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['board']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdListBoardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.lists>['board']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getListsIdListBoardQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListsIdListBoard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['board']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdListBoardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.lists>['board']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getListsIdListBoardQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getListsIdListBoardFieldQueryKey(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['board']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.lists>['board']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lists', '/lists/{idList}/board/{field}', params, params2, keyArgs] as const
}

export function getListsIdListBoardFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['board']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['board']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['board']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.lists>['board']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['board']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListsIdListBoardFieldQueryKey>
  >({
    queryKey: getListsIdListBoardFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lists(params)
        .board(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useListsIdListBoardField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['board']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['board']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['board']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['board']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdListBoardFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.lists>['board']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getListsIdListBoardFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseListsIdListBoardField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['board']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['board']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['board']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['board']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdListBoardFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.lists>['board']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getListsIdListBoardFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getListsIdListCardsQueryKey(
  params: Parameters<typeof client.lists>[0],
  options: Parameters<ReturnType<typeof client.lists>['cards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lists', '/lists/{idList}/cards', params, keyArgs] as const
}

export function getListsIdListCardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options: Parameters<ReturnType<typeof client.lists>['cards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListsIdListCardsQueryKey>
  >({
    queryKey: getListsIdListCardsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lists(params)
        .cards.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useListsIdListCards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdListCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.lists>['cards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getListsIdListCardsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListsIdListCards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdListCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.lists>['cards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getListsIdListCardsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostListsIdListCardsMutationKey() {
  return ['lists', '/lists/{idList}/cards', 'POST'] as const
}

export function getPostListsIdListCardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.lists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.lists>['cards']['post']>[0]
      options: Parameters<ReturnType<typeof client.lists>['cards']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListsIdListCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(params).cards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListsIdListCards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.lists>['cards']['post']>[0]
          options: Parameters<ReturnType<typeof client.lists>['cards']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListsIdListCardsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getListsIdListCardsFilterQueryKey(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['cards']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.lists>['cards']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lists', '/lists/{idList}/cards/{filter}', params, params2, keyArgs] as const
}

export function getListsIdListCardsFilterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['cards']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.lists>['cards']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['cards']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListsIdListCardsFilterQueryKey>
  >({
    queryKey: getListsIdListCardsFilterQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lists(params)
        .cards(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useListsIdListCardsFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['cards']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['cards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdListCardsFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.lists>['cards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getListsIdListCardsFilterQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseListsIdListCardsFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['cards']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['cards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdListCardsFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.lists>['cards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getListsIdListCardsFilterQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutListsIdListClosedMutationKey() {
  return ['lists', '/lists/{idList}/closed', 'PUT'] as const
}

export function getPutListsIdListClosedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['closed']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.lists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['closed']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.lists>['closed']['put']>[0]
      options: Parameters<ReturnType<typeof client.lists>['closed']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutListsIdListClosedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(params).closed.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutListsIdListClosed<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['closed']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['closed']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.lists>['closed']['put']>[0]
          options: Parameters<ReturnType<typeof client.lists>['closed']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutListsIdListClosedMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutListsIdListIdBoardMutationKey() {
  return ['lists', '/lists/{idList}/idBoard', 'PUT'] as const
}

export function getPutListsIdListIdBoardMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['idBoard']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.lists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['idBoard']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.lists>['idBoard']['put']>[0]
      options: Parameters<ReturnType<typeof client.lists>['idBoard']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutListsIdListIdBoardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(params).idBoard.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutListsIdListIdBoard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['idBoard']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['idBoard']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.lists>['idBoard']['put']>[0]
          options: Parameters<ReturnType<typeof client.lists>['idBoard']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutListsIdListIdBoardMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListsIdListMoveAllCardsMutationKey() {
  return ['lists', '/lists/{idList}/moveAllCards', 'POST'] as const
}

export function getPostListsIdListMoveAllCardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['moveAllCards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.lists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['moveAllCards']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.lists>['moveAllCards']['post']>[0]
      options: Parameters<ReturnType<typeof client.lists>['moveAllCards']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListsIdListMoveAllCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(params).moveAllCards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListsIdListMoveAllCards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['moveAllCards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['moveAllCards']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.lists>['moveAllCards']['post']>[0]
          options: Parameters<ReturnType<typeof client.lists>['moveAllCards']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListsIdListMoveAllCardsMutationOptions<TError, TOnMutateResult>(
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

export function getPutListsIdListNameMutationKey() {
  return ['lists', '/lists/{idList}/name', 'PUT'] as const
}

export function getPutListsIdListNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['name']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.lists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['name']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.lists>['name']['put']>[0]
      options: Parameters<ReturnType<typeof client.lists>['name']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutListsIdListNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(params).name.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutListsIdListName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['name']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['name']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.lists>['name']['put']>[0]
          options: Parameters<ReturnType<typeof client.lists>['name']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutListsIdListNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutListsIdListPosMutationKey() {
  return ['lists', '/lists/{idList}/pos', 'PUT'] as const
}

export function getPutListsIdListPosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['pos']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.lists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['pos']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.lists>['pos']['put']>[0]
      options: Parameters<ReturnType<typeof client.lists>['pos']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutListsIdListPosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(params).pos.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutListsIdListPos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['pos']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['pos']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.lists>['pos']['put']>[0]
          options: Parameters<ReturnType<typeof client.lists>['pos']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutListsIdListPosMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutListsIdListSubscribedMutationKey() {
  return ['lists', '/lists/{idList}/subscribed', 'PUT'] as const
}

export function getPutListsIdListSubscribedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['subscribed']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.lists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['subscribed']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.lists>['subscribed']['put']>[0]
      options: Parameters<ReturnType<typeof client.lists>['subscribed']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutListsIdListSubscribedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(params).subscribed.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutListsIdListSubscribed<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['subscribed']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['subscribed']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.lists>['subscribed']['put']>[0]
          options: Parameters<ReturnType<typeof client.lists>['subscribed']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutListsIdListSubscribedMutationOptions<TError, TOnMutateResult>(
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

export function getListsIdListFieldQueryKey(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.lists>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lists', '/lists/{idList}/{field}', params, params2, keyArgs] as const
}

export function getListsIdListFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.lists>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListsIdListFieldQueryKey>
  >({
    queryKey: getListsIdListFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lists(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useListsIdListField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdListFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.lists>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getListsIdListFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseListsIdListField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdListFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.lists>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getListsIdListFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMembersIdMemberQueryKey(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}', params, keyArgs] as const
}

export function getMembersIdMemberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.members>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.members>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberQueryKey>
  >({
    queryKey: getMembersIdMemberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMember<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.members>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMembersIdMemberQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMembersIdMember<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.members>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMembersIdMemberQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutMembersIdMemberMutationKey() {
  return ['members', '/members/{idMember}', 'PUT'] as const
}

export function getPutMembersIdMemberMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.members>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.members>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.members>['put']>[0]
      options: Parameters<ReturnType<typeof client.members>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMembersIdMember<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.members>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.members>['put']>[0]
          options: Parameters<ReturnType<typeof client.members>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMembersIdMemberMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMembersIdMemberActionsQueryKey(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/actions', params, keyArgs] as const
}

export function getMembersIdMemberActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['actions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberActionsQueryKey>
  >({
    queryKey: getMembersIdMemberActionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .actions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberActionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberActionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMembersIdMemberAvatarMutationKey() {
  return ['members', '/members/{idMember}/avatar', 'POST'] as const
}

export function getPostMembersIdMemberAvatarMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['avatar']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['avatar']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.members>['avatar']['post']>[0]
      options: Parameters<ReturnType<typeof client.members>['avatar']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembersIdMemberAvatarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).avatar.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMembersIdMemberAvatar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['avatar']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['avatar']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.members>['avatar']['post']>[0]
          options: Parameters<ReturnType<typeof client.members>['avatar']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMembersIdMemberAvatarMutationOptions<TError, TOnMutateResult>(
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

export function getPutMembersIdMemberAvatarSourceMutationKey() {
  return ['members', '/members/{idMember}/avatarSource', 'PUT'] as const
}

export function getPutMembersIdMemberAvatarSourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['avatarSource']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['avatarSource']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.members>['avatarSource']['put']>[0]
      options: Parameters<ReturnType<typeof client.members>['avatarSource']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdMemberAvatarSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).avatarSource.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMembersIdMemberAvatarSource<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['avatarSource']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['avatarSource']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.members>['avatarSource']['put']>[0]
          options: Parameters<ReturnType<typeof client.members>['avatarSource']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMembersIdMemberAvatarSourceMutationOptions<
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

export function getPutMembersIdMemberBioMutationKey() {
  return ['members', '/members/{idMember}/bio', 'PUT'] as const
}

export function getPutMembersIdMemberBioMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['bio']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['bio']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.members>['bio']['put']>[0]
      options: Parameters<ReturnType<typeof client.members>['bio']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdMemberBioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).bio.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMembersIdMemberBio<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['bio']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['bio']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.members>['bio']['put']>[0]
          options: Parameters<ReturnType<typeof client.members>['bio']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMembersIdMemberBioMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMembersIdMemberBoardBackgroundsQueryKey(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/boardBackgrounds', params, keyArgs] as const
}

export function getMembersIdMemberBoardBackgroundsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberBoardBackgroundsQueryKey>
  >({
    queryKey: getMembersIdMemberBoardBackgroundsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .boardBackgrounds.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberBoardBackgrounds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberBoardBackgroundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberBoardBackgroundsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberBoardBackgrounds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberBoardBackgroundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberBoardBackgroundsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMembersIdMemberBoardBackgroundsMutationKey() {
  return ['members', '/members/{idMember}/boardBackgrounds', 'POST'] as const
}

export function getPostMembersIdMemberBoardBackgroundsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['post']>[0]
      options: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembersIdMemberBoardBackgroundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).boardBackgrounds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMembersIdMemberBoardBackgrounds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['post']>[0]
          options: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMembersIdMemberBoardBackgroundsMutationOptions<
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

export function getMembersIdMemberBoardBackgroundsIdBoardBackgroundQueryKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{idMember}/boardBackgrounds/{idBoardBackground}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMembersIdMemberBoardBackgroundsIdBoardBackgroundQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberBoardBackgroundsIdBoardBackgroundQueryKey>
  >({
    queryKey: getMembersIdMemberBoardBackgroundsIdBoardBackgroundQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .boardBackgrounds(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberBoardBackgroundsIdBoardBackground<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberBoardBackgroundsIdBoardBackgroundQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberBoardBackgroundsIdBoardBackgroundQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberBoardBackgroundsIdBoardBackground<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberBoardBackgroundsIdBoardBackgroundQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberBoardBackgroundsIdBoardBackgroundQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutMembersIdMemberBoardBackgroundsIdBoardBackgroundMutationKey() {
  return ['members', '/members/{idMember}/boardBackgrounds/{idBoardBackground}', 'PUT'] as const
}

export function getPutMembersIdMemberBoardBackgroundsIdBoardBackgroundMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdMemberBoardBackgroundsIdBoardBackgroundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .boardBackgrounds(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMembersIdMemberBoardBackgroundsIdBoardBackground<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']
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
  const mutationDefaults = getPutMembersIdMemberBoardBackgroundsIdBoardBackgroundMutationOptions<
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

export function getDeleteMembersIdMemberBoardBackgroundsIdBoardBackgroundMutationKey() {
  return ['members', '/members/{idMember}/boardBackgrounds/{idBoardBackground}', 'DELETE'] as const
}

export function getDeleteMembersIdMemberBoardBackgroundsIdBoardBackgroundMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMembersIdMemberBoardBackgroundsIdBoardBackgroundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .boardBackgrounds(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMembersIdMemberBoardBackgroundsIdBoardBackground<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']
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
  const mutationDefaults = getDeleteMembersIdMemberBoardBackgroundsIdBoardBackgroundMutationOptions<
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

export function getMembersIdMemberBoardStarsQueryKey(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['boardStars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/boardStars', params, keyArgs] as const
}

export function getMembersIdMemberBoardStarsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['boardStars']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberBoardStarsQueryKey>
  >({
    queryKey: getMembersIdMemberBoardStarsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .boardStars.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberBoardStars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberBoardStarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['boardStars']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberBoardStarsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberBoardStars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberBoardStarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['boardStars']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberBoardStarsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMembersIdMemberBoardStarsMutationKey() {
  return ['members', '/members/{idMember}/boardStars', 'POST'] as const
}

export function getPostMembersIdMemberBoardStarsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.members>['boardStars']['post']>[0]
      options: Parameters<ReturnType<typeof client.members>['boardStars']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembersIdMemberBoardStarsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).boardStars.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMembersIdMemberBoardStars<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.members>['boardStars']['post']>[0]
          options: Parameters<ReturnType<typeof client.members>['boardStars']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMembersIdMemberBoardStarsMutationOptions<TError, TOnMutateResult>(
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

export function getMembersIdMemberBoardStarsIdBoardStarQueryKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardStars']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{idMember}/boardStars/{idBoardStar}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMembersIdMemberBoardStarsIdBoardStarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardStars']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberBoardStarsIdBoardStarQueryKey>
  >({
    queryKey: getMembersIdMemberBoardStarsIdBoardStarQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .boardStars(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberBoardStarsIdBoardStar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardStars']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberBoardStarsIdBoardStarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberBoardStarsIdBoardStarQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberBoardStarsIdBoardStar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardStars']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberBoardStarsIdBoardStarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberBoardStarsIdBoardStarQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutMembersIdMemberBoardStarsIdBoardStarMutationKey() {
  return ['members', '/members/{idMember}/boardStars/{idBoardStar}', 'PUT'] as const
}

export function getPutMembersIdMemberBoardStarsIdBoardStarMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardStars']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdMemberBoardStarsIdBoardStarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).boardStars(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMembersIdMemberBoardStarsIdBoardStar<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardStars']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMembersIdMemberBoardStarsIdBoardStarMutationOptions<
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

export function getDeleteMembersIdMemberBoardStarsIdBoardStarMutationKey() {
  return ['members', '/members/{idMember}/boardStars/{idBoardStar}', 'DELETE'] as const
}

export function getDeleteMembersIdMemberBoardStarsIdBoardStarMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardStars']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMembersIdMemberBoardStarsIdBoardStarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).boardStars(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMembersIdMemberBoardStarsIdBoardStar<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardStars']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']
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
  const mutationDefaults = getDeleteMembersIdMemberBoardStarsIdBoardStarMutationOptions<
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

export function getPutMembersIdMemberBoardStarsIdBoardStarIdBoardMutationKey() {
  return ['members', '/members/{idMember}/boardStars/{idBoardStar}/idBoard', 'PUT'] as const
}

export function getPutMembersIdMemberBoardStarsIdBoardStarIdBoardMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['idBoard']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardStars']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['idBoard']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.members>['boardStars']>['idBoard']['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.members>['boardStars']>['idBoard']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdMemberBoardStarsIdBoardStarIdBoardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .boardStars(params2)
        .idBoard.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMembersIdMemberBoardStarsIdBoardStarIdBoard<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['idBoard']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardStars']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.members>['boardStars']>['idBoard']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.members>['boardStars']>['idBoard']['put']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.members>['boardStars']>['idBoard']['put']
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
  const mutationDefaults = getPutMembersIdMemberBoardStarsIdBoardStarIdBoardMutationOptions<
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

export function getPutMembersIdMemberBoardStarsIdBoardStarPosMutationKey() {
  return ['members', '/members/{idMember}/boardStars/{idBoardStar}/pos', 'PUT'] as const
}

export function getPutMembersIdMemberBoardStarsIdBoardStarPosMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['pos']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardStars']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['pos']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['pos']['put']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.members>['boardStars']>['pos']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdMemberBoardStarsIdBoardStarPosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .boardStars(params2)
        .pos.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMembersIdMemberBoardStarsIdBoardStarPos<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['pos']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardStars']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['pos']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.members>['boardStars']>['pos']['put']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.members>['boardStars']>['pos']['put']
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
  const mutationDefaults = getPutMembersIdMemberBoardStarsIdBoardStarPosMutationOptions<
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

export function getMembersIdMemberBoardsQueryKey(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['boards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/boards', params, keyArgs] as const
}

export function getMembersIdMemberBoardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['boards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['boards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['boards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberBoardsQueryKey>
  >({
    queryKey: getMembersIdMemberBoardsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .boards.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberBoards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['boards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['boards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberBoardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['boards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberBoardsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberBoards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['boards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['boards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberBoardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['boards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberBoardsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMembersIdMemberBoardsFilterQueryKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boards']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.members>['boards']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/boards/{filter}', params, params2, keyArgs] as const
}

export function getMembersIdMemberBoardsFilterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boards']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.members>['boards']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boards']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberBoardsFilterQueryKey>
  >({
    queryKey: getMembersIdMemberBoardsFilterQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .boards(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberBoardsFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boards']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberBoardsFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.members>['boards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberBoardsFilterQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberBoardsFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boards']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberBoardsFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.members>['boards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberBoardsFilterQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMembersIdMemberBoardsInvitedQueryKey(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['boardsInvited']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/boardsInvited', params, keyArgs] as const
}

export function getMembersIdMemberBoardsInvitedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardsInvited']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardsInvited']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['boardsInvited']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['boardsInvited']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberBoardsInvitedQueryKey>
  >({
    queryKey: getMembersIdMemberBoardsInvitedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .boardsInvited.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberBoardsInvited<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardsInvited']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardsInvited']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['boardsInvited']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberBoardsInvitedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['boardsInvited']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberBoardsInvitedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberBoardsInvited<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardsInvited']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardsInvited']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['boardsInvited']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberBoardsInvitedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['boardsInvited']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberBoardsInvitedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMembersIdMemberBoardsInvitedFieldQueryKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardsInvited']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.members>['boardsInvited']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/boardsInvited/{field}', params, params2, keyArgs] as const
}

export function getMembersIdMemberBoardsInvitedFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardsInvited']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardsInvited']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardsInvited']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.members>['boardsInvited']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardsInvited']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberBoardsInvitedFieldQueryKey>
  >({
    queryKey: getMembersIdMemberBoardsInvitedFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .boardsInvited(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberBoardsInvitedField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardsInvited']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardsInvited']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardsInvited']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['boardsInvited']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberBoardsInvitedFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.members>['boardsInvited']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberBoardsInvitedFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberBoardsInvitedField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardsInvited']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardsInvited']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardsInvited']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['boardsInvited']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberBoardsInvitedFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.members>['boardsInvited']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberBoardsInvitedFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMembersIdMemberCardsQueryKey(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['cards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/cards', params, keyArgs] as const
}

export function getMembersIdMemberCardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['cards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['cards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['cards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberCardsQueryKey>
  >({
    queryKey: getMembersIdMemberCardsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .cards.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberCards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['cards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['cards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['cards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberCardsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberCards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['cards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['cards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['cards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberCardsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMembersIdMemberCardsFilterQueryKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['cards']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.members>['cards']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/cards/{filter}', params, params2, keyArgs] as const
}

export function getMembersIdMemberCardsFilterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['cards']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.members>['cards']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['cards']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberCardsFilterQueryKey>
  >({
    queryKey: getMembersIdMemberCardsFilterQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .cards(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberCardsFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['cards']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['cards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberCardsFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.members>['cards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberCardsFilterQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberCardsFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['cards']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['cards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberCardsFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.members>['cards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberCardsFilterQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMembersIdMemberCustomBoardBackgroundsQueryKey(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/customBoardBackgrounds', params, keyArgs] as const
}

export function getMembersIdMemberCustomBoardBackgroundsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberCustomBoardBackgroundsQueryKey>
  >({
    queryKey: getMembersIdMemberCustomBoardBackgroundsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .customBoardBackgrounds.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberCustomBoardBackgrounds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberCustomBoardBackgroundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberCustomBoardBackgroundsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberCustomBoardBackgrounds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberCustomBoardBackgroundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberCustomBoardBackgroundsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMembersIdMemberCustomBoardBackgroundsMutationKey() {
  return ['members', '/members/{idMember}/customBoardBackgrounds', 'POST'] as const
}

export function getPostMembersIdMemberCustomBoardBackgroundsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']['post']>[0]
      options: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembersIdMemberCustomBoardBackgroundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .customBoardBackgrounds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMembersIdMemberCustomBoardBackgrounds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']['post']>[0]
          options: Parameters<
            ReturnType<typeof client.members>['customBoardBackgrounds']['post']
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
  const mutationDefaults = getPostMembersIdMemberCustomBoardBackgroundsMutationOptions<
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

export function getMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundQueryKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{idMember}/customBoardBackgrounds/{idBoardBackground}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundQueryKey>
  >({
    queryKey: getMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .customBoardBackgrounds(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberCustomBoardBackgroundsIdBoardBackground<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberCustomBoardBackgroundsIdBoardBackground<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundMutationKey() {
  return [
    'members',
    '/members/{idMember}/customBoardBackgrounds/{idBoardBackground}',
    'PUT',
  ] as const
}

export function getPutMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .customBoardBackgrounds(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMembersIdMemberCustomBoardBackgroundsIdBoardBackground<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']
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
  const mutationDefaults =
    getPutMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundMutationOptions<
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

export function getDeleteMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundMutationKey() {
  return [
    'members',
    '/members/{idMember}/customBoardBackgrounds/{idBoardBackground}',
    'DELETE',
  ] as const
}

export function getDeleteMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .customBoardBackgrounds(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMembersIdMemberCustomBoardBackgroundsIdBoardBackground<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']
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
  const mutationDefaults =
    getDeleteMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundMutationOptions<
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

export function getMembersIdMemberCustomEmojiQueryKey(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['customEmoji']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/customEmoji', params, keyArgs] as const
}

export function getMembersIdMemberCustomEmojiQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['customEmoji']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberCustomEmojiQueryKey>
  >({
    queryKey: getMembersIdMemberCustomEmojiQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .customEmoji.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberCustomEmoji<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberCustomEmojiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['customEmoji']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberCustomEmojiQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberCustomEmoji<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberCustomEmojiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['customEmoji']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberCustomEmojiQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMembersIdMemberCustomEmojiMutationKey() {
  return ['members', '/members/{idMember}/customEmoji', 'POST'] as const
}

export function getPostMembersIdMemberCustomEmojiMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.members>['customEmoji']['post']>[0]
      options: Parameters<ReturnType<typeof client.members>['customEmoji']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembersIdMemberCustomEmojiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).customEmoji.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMembersIdMemberCustomEmoji<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.members>['customEmoji']['post']>[0]
          options: Parameters<ReturnType<typeof client.members>['customEmoji']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMembersIdMemberCustomEmojiMutationOptions<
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

export function getMembersIdMemberCustomEmojiIdCustomEmojiQueryKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customEmoji']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{idMember}/customEmoji/{idCustomEmoji}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMembersIdMemberCustomEmojiIdCustomEmojiQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customEmoji']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberCustomEmojiIdCustomEmojiQueryKey>
  >({
    queryKey: getMembersIdMemberCustomEmojiIdCustomEmojiQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .customEmoji(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberCustomEmojiIdCustomEmoji<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customEmoji']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberCustomEmojiIdCustomEmojiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberCustomEmojiIdCustomEmojiQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberCustomEmojiIdCustomEmoji<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customEmoji']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberCustomEmojiIdCustomEmojiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberCustomEmojiIdCustomEmojiQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMembersIdMemberCustomStickersQueryKey(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['customStickers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/customStickers', params, keyArgs] as const
}

export function getMembersIdMemberCustomStickersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['customStickers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberCustomStickersQueryKey>
  >({
    queryKey: getMembersIdMemberCustomStickersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .customStickers.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberCustomStickers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberCustomStickersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['customStickers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberCustomStickersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberCustomStickers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberCustomStickersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['customStickers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberCustomStickersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMembersIdMemberCustomStickersMutationKey() {
  return ['members', '/members/{idMember}/customStickers', 'POST'] as const
}

export function getPostMembersIdMemberCustomStickersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.members>['customStickers']['post']>[0]
      options: Parameters<ReturnType<typeof client.members>['customStickers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembersIdMemberCustomStickersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).customStickers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMembersIdMemberCustomStickers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.members>['customStickers']['post']>[0]
          options: Parameters<ReturnType<typeof client.members>['customStickers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMembersIdMemberCustomStickersMutationOptions<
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

export function getMembersIdMemberCustomStickersIdCustomStickerQueryKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customStickers']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{idMember}/customStickers/{idCustomSticker}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMembersIdMemberCustomStickersIdCustomStickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customStickers']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberCustomStickersIdCustomStickerQueryKey>
  >({
    queryKey: getMembersIdMemberCustomStickersIdCustomStickerQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .customStickers(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberCustomStickersIdCustomSticker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customStickers']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberCustomStickersIdCustomStickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberCustomStickersIdCustomStickerQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberCustomStickersIdCustomSticker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customStickers']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberCustomStickersIdCustomStickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberCustomStickersIdCustomStickerQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMembersIdMemberCustomStickersIdCustomStickerMutationKey() {
  return ['members', '/members/{idMember}/customStickers/{idCustomSticker}', 'DELETE'] as const
}

export function getDeleteMembersIdMemberCustomStickersIdCustomStickerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customStickers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMembersIdMemberCustomStickersIdCustomStickerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .customStickers(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMembersIdMemberCustomStickersIdCustomSticker<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customStickers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']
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
  const mutationDefaults = getDeleteMembersIdMemberCustomStickersIdCustomStickerMutationOptions<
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

export function getMembersIdMemberDeltasQueryKey(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['deltas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/deltas', params, keyArgs] as const
}

export function getMembersIdMemberDeltasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['deltas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['deltas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['deltas']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['deltas']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberDeltasQueryKey>
  >({
    queryKey: getMembersIdMemberDeltasQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .deltas.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberDeltas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['deltas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['deltas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['deltas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberDeltasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['deltas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberDeltasQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberDeltas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['deltas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['deltas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['deltas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberDeltasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['deltas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberDeltasQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutMembersIdMemberFullNameMutationKey() {
  return ['members', '/members/{idMember}/fullName', 'PUT'] as const
}

export function getPutMembersIdMemberFullNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['fullName']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['fullName']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.members>['fullName']['put']>[0]
      options: Parameters<ReturnType<typeof client.members>['fullName']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdMemberFullNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).fullName.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMembersIdMemberFullName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['fullName']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['fullName']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.members>['fullName']['put']>[0]
          options: Parameters<ReturnType<typeof client.members>['fullName']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMembersIdMemberFullNameMutationOptions<TError, TOnMutateResult>(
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

export function getPutMembersIdMemberInitialsMutationKey() {
  return ['members', '/members/{idMember}/initials', 'PUT'] as const
}

export function getPutMembersIdMemberInitialsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['initials']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['initials']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.members>['initials']['put']>[0]
      options: Parameters<ReturnType<typeof client.members>['initials']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdMemberInitialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).initials.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMembersIdMemberInitials<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['initials']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['initials']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.members>['initials']['put']>[0]
          options: Parameters<ReturnType<typeof client.members>['initials']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMembersIdMemberInitialsMutationOptions<TError, TOnMutateResult>(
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

export function getMembersIdMemberNotificationsQueryKey(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['notifications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/notifications', params, keyArgs] as const
}

export function getMembersIdMemberNotificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['notifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['notifications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['notifications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberNotificationsQueryKey>
  >({
    queryKey: getMembersIdMemberNotificationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .notifications.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberNotifications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['notifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['notifications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['notifications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberNotificationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberNotifications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['notifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['notifications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['notifications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberNotificationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMembersIdMemberNotificationsFilterQueryKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['notifications']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.members>['notifications']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{idMember}/notifications/{filter}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMembersIdMemberNotificationsFilterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['notifications']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['notifications']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['notifications']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.members>['notifications']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['notifications']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberNotificationsFilterQueryKey>
  >({
    queryKey: getMembersIdMemberNotificationsFilterQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .notifications(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberNotificationsFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['notifications']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['notifications']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['notifications']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['notifications']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberNotificationsFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.members>['notifications']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberNotificationsFilterQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberNotificationsFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['notifications']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['notifications']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['notifications']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['notifications']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberNotificationsFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.members>['notifications']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberNotificationsFilterQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMembersIdMemberOneTimeMessagesDismissedMutationKey() {
  return ['members', '/members/{idMember}/oneTimeMessagesDismissed', 'POST'] as const
}

export function getPostMembersIdMemberOneTimeMessagesDismissedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']>[0]
      options: Parameters<ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembersIdMemberOneTimeMessagesDismissedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .oneTimeMessagesDismissed.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMembersIdMemberOneTimeMessagesDismissed<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']>[0]
          options: Parameters<
            ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']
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
  const mutationDefaults = getPostMembersIdMemberOneTimeMessagesDismissedMutationOptions<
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

export function getMembersIdMemberOrganizationsQueryKey(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['organizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/organizations', params, keyArgs] as const
}

export function getMembersIdMemberOrganizationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['organizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['organizations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['organizations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['organizations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberOrganizationsQueryKey>
  >({
    queryKey: getMembersIdMemberOrganizationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .organizations.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberOrganizations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['organizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['organizations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['organizations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['organizations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberOrganizationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberOrganizations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['organizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['organizations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['organizations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['organizations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberOrganizationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMembersIdMemberOrganizationsFilterQueryKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['organizations']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.members>['organizations']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{idMember}/organizations/{filter}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMembersIdMemberOrganizationsFilterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['organizations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['organizations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['organizations']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.members>['organizations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['organizations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberOrganizationsFilterQueryKey>
  >({
    queryKey: getMembersIdMemberOrganizationsFilterQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .organizations(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberOrganizationsFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['organizations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['organizations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['organizations']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['organizations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberOrganizationsFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.members>['organizations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberOrganizationsFilterQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberOrganizationsFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['organizations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['organizations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['organizations']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['organizations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberOrganizationsFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.members>['organizations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberOrganizationsFilterQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMembersIdMemberOrganizationsInvitedQueryKey(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['organizationsInvited']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/organizationsInvited', params, keyArgs] as const
}

export function getMembersIdMemberOrganizationsInvitedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['organizationsInvited']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['organizationsInvited']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['organizationsInvited']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['organizationsInvited']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberOrganizationsInvitedQueryKey>
  >({
    queryKey: getMembersIdMemberOrganizationsInvitedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .organizationsInvited.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberOrganizationsInvited<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['organizationsInvited']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['organizationsInvited']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['organizationsInvited']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberOrganizationsInvitedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['organizationsInvited']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberOrganizationsInvitedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberOrganizationsInvited<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['organizationsInvited']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['organizationsInvited']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['organizationsInvited']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberOrganizationsInvitedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['organizationsInvited']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberOrganizationsInvitedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMembersIdMemberOrganizationsInvitedFieldQueryKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['organizationsInvited']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.members>['organizationsInvited']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{idMember}/organizationsInvited/{field}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMembersIdMemberOrganizationsInvitedFieldQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['organizationsInvited']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['organizationsInvited']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['organizationsInvited']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.members>['organizationsInvited']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.members>['organizationsInvited']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberOrganizationsInvitedFieldQueryKey>
  >({
    queryKey: getMembersIdMemberOrganizationsInvitedFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .organizationsInvited(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberOrganizationsInvitedField<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['organizationsInvited']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['organizationsInvited']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['organizationsInvited']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['organizationsInvited']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberOrganizationsInvitedFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.members>['organizationsInvited']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberOrganizationsInvitedFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberOrganizationsInvitedField<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['organizationsInvited']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['organizationsInvited']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['organizationsInvited']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['organizationsInvited']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberOrganizationsInvitedFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.members>['organizationsInvited']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberOrganizationsInvitedFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutMembersIdMemberPrefsColorBlindMutationKey() {
  return ['members', '/members/{idMember}/prefs/colorBlind', 'PUT'] as const
}

export function getPutMembersIdMemberPrefsColorBlindMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['prefs']['colorBlind']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['prefs']['colorBlind']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.members>['prefs']['colorBlind']['put']>[0]
      options: Parameters<ReturnType<typeof client.members>['prefs']['colorBlind']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdMemberPrefsColorBlindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).prefs.colorBlind.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMembersIdMemberPrefsColorBlind<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['prefs']['colorBlind']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['prefs']['colorBlind']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.members>['prefs']['colorBlind']['put']>[0]
          options: Parameters<ReturnType<typeof client.members>['prefs']['colorBlind']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMembersIdMemberPrefsColorBlindMutationOptions<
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

export function getPutMembersIdMemberPrefsLocaleMutationKey() {
  return ['members', '/members/{idMember}/prefs/locale', 'PUT'] as const
}

export function getPutMembersIdMemberPrefsLocaleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['prefs']['locale']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['prefs']['locale']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.members>['prefs']['locale']['put']>[0]
      options: Parameters<ReturnType<typeof client.members>['prefs']['locale']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdMemberPrefsLocaleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).prefs.locale.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMembersIdMemberPrefsLocale<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['prefs']['locale']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['prefs']['locale']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.members>['prefs']['locale']['put']>[0]
          options: Parameters<ReturnType<typeof client.members>['prefs']['locale']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMembersIdMemberPrefsLocaleMutationOptions<TError, TOnMutateResult>(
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

export function getPutMembersIdMemberPrefsMinutesBetweenSummariesMutationKey() {
  return ['members', '/members/{idMember}/prefs/minutesBetweenSummaries', 'PUT'] as const
}

export function getPutMembersIdMemberPrefsMinutesBetweenSummariesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['prefs']['minutesBetweenSummaries']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.members>['prefs']['minutesBetweenSummaries']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.members>['prefs']['minutesBetweenSummaries']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.members>['prefs']['minutesBetweenSummaries']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdMemberPrefsMinutesBetweenSummariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .prefs.minutesBetweenSummaries.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMembersIdMemberPrefsMinutesBetweenSummaries<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['prefs']['minutesBetweenSummaries']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.members>['prefs']['minutesBetweenSummaries']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.members>['prefs']['minutesBetweenSummaries']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.members>['prefs']['minutesBetweenSummaries']['put']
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
  const mutationDefaults = getPutMembersIdMemberPrefsMinutesBetweenSummariesMutationOptions<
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

export function getMembersIdMemberSavedSearchesQueryKey(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['savedSearches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/savedSearches', params, keyArgs] as const
}

export function getMembersIdMemberSavedSearchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['savedSearches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberSavedSearchesQueryKey>
  >({
    queryKey: getMembersIdMemberSavedSearchesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .savedSearches.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberSavedSearches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberSavedSearchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['savedSearches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberSavedSearchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberSavedSearches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberSavedSearchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['savedSearches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberSavedSearchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMembersIdMemberSavedSearchesMutationKey() {
  return ['members', '/members/{idMember}/savedSearches', 'POST'] as const
}

export function getPostMembersIdMemberSavedSearchesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.members>['savedSearches']['post']>[0]
      options: Parameters<ReturnType<typeof client.members>['savedSearches']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembersIdMemberSavedSearchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).savedSearches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMembersIdMemberSavedSearches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.members>['savedSearches']['post']>[0]
          options: Parameters<ReturnType<typeof client.members>['savedSearches']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMembersIdMemberSavedSearchesMutationOptions<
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

export function getMembersIdMemberSavedSearchesIdSavedSearchQueryKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{idMember}/savedSearches/{idSavedSearch}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMembersIdMemberSavedSearchesIdSavedSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberSavedSearchesIdSavedSearchQueryKey>
  >({
    queryKey: getMembersIdMemberSavedSearchesIdSavedSearchQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .savedSearches(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberSavedSearchesIdSavedSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberSavedSearchesIdSavedSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberSavedSearchesIdSavedSearchQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberSavedSearchesIdSavedSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberSavedSearchesIdSavedSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberSavedSearchesIdSavedSearchQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutMembersIdMemberSavedSearchesIdSavedSearchMutationKey() {
  return ['members', '/members/{idMember}/savedSearches/{idSavedSearch}', 'PUT'] as const
}

export function getPutMembersIdMemberSavedSearchesIdSavedSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdMemberSavedSearchesIdSavedSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).savedSearches(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMembersIdMemberSavedSearchesIdSavedSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']>[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']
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
  const mutationDefaults = getPutMembersIdMemberSavedSearchesIdSavedSearchMutationOptions<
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

export function getDeleteMembersIdMemberSavedSearchesIdSavedSearchMutationKey() {
  return ['members', '/members/{idMember}/savedSearches/{idSavedSearch}', 'DELETE'] as const
}

export function getDeleteMembersIdMemberSavedSearchesIdSavedSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMembersIdMemberSavedSearchesIdSavedSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .savedSearches(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMembersIdMemberSavedSearchesIdSavedSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']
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
  const mutationDefaults = getDeleteMembersIdMemberSavedSearchesIdSavedSearchMutationOptions<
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

export function getPutMembersIdMemberSavedSearchesIdSavedSearchNameMutationKey() {
  return ['members', '/members/{idMember}/savedSearches/{idSavedSearch}/name', 'PUT'] as const
}

export function getPutMembersIdMemberSavedSearchesIdSavedSearchNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['name']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['name']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.members>['savedSearches']>['name']['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.members>['savedSearches']>['name']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdMemberSavedSearchesIdSavedSearchNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .savedSearches(params2)
        .name.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMembersIdMemberSavedSearchesIdSavedSearchName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['name']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.members>['savedSearches']>['name']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.members>['savedSearches']>['name']['put']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.members>['savedSearches']>['name']['put']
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
  const mutationDefaults = getPutMembersIdMemberSavedSearchesIdSavedSearchNameMutationOptions<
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

export function getPutMembersIdMemberSavedSearchesIdSavedSearchPosMutationKey() {
  return ['members', '/members/{idMember}/savedSearches/{idSavedSearch}/pos', 'PUT'] as const
}

export function getPutMembersIdMemberSavedSearchesIdSavedSearchPosMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['pos']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['pos']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.members>['savedSearches']>['pos']['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.members>['savedSearches']>['pos']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdMemberSavedSearchesIdSavedSearchPosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .savedSearches(params2)
        .pos.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMembersIdMemberSavedSearchesIdSavedSearchPos<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['pos']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['pos']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.members>['savedSearches']>['pos']['put']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.members>['savedSearches']>['pos']['put']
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
  const mutationDefaults = getPutMembersIdMemberSavedSearchesIdSavedSearchPosMutationOptions<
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

export function getPutMembersIdMemberSavedSearchesIdSavedSearchQueryMutationKey() {
  return ['members', '/members/{idMember}/savedSearches/{idSavedSearch}/query', 'PUT'] as const
}

export function getPutMembersIdMemberSavedSearchesIdSavedSearchQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['query']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['query']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.members>['savedSearches']>['query']['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.members>['savedSearches']>['query']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdMemberSavedSearchesIdSavedSearchQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .savedSearches(params2)
        .query.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMembersIdMemberSavedSearchesIdSavedSearchQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['query']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.members>['savedSearches']>['query']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.members>['savedSearches']>['query']['put']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.members>['savedSearches']>['query']['put']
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
  const mutationDefaults = getPutMembersIdMemberSavedSearchesIdSavedSearchQueryMutationOptions<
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

export function getMembersIdMemberTokensQueryKey(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/tokens', params, keyArgs] as const
}

export function getMembersIdMemberTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: Parameters<ReturnType<typeof client.members>['tokens']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['tokens']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberTokensQueryKey>
  >({
    queryKey: getMembersIdMemberTokensQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .tokens.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberTokens<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['tokens']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['tokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberTokensQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberTokens<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['tokens']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['tokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberTokensQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutMembersIdMemberUsernameMutationKey() {
  return ['members', '/members/{idMember}/username', 'PUT'] as const
}

export function getPutMembersIdMemberUsernameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['username']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['username']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.members>['username']['put']>[0]
      options: Parameters<ReturnType<typeof client.members>['username']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdMemberUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).username.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMembersIdMemberUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['username']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['username']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.members>['username']['put']>[0]
          options: Parameters<ReturnType<typeof client.members>['username']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMembersIdMemberUsernameMutationOptions<TError, TOnMutateResult>(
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

export function getMembersIdMemberFieldQueryKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.members>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/{field}', params, params2, keyArgs] as const
}

export function getMembersIdMemberFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.members>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdMemberFieldQueryKey>
  >({
    queryKey: getMembersIdMemberFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersIdMemberField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.members>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMembersIdMemberFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembersIdMemberField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdMemberFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.members>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMembersIdMemberFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNotificationsAllReadMutationKey() {
  return ['notifications', '/notifications/all/read', 'POST'] as const
}

export function getPostNotificationsAllReadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.all.read.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.notifications.all.read.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.notifications.all.read.post>[0]
      options: Parameters<typeof client.notifications.all.read.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsAllReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications.all.read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotificationsAllRead<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.all.read.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.notifications.all.read.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.notifications.all.read.post>[0]
          options: Parameters<typeof client.notifications.all.read.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNotificationsAllReadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationQueryKey(
  params: Parameters<typeof client.notifications>[0],
  options: Parameters<ReturnType<typeof client.notifications>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{idNotification}', params, keyArgs] as const
}

export function getNotificationsIdNotificationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: Parameters<ReturnType<typeof client.notifications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdNotificationQueryKey>
  >({
    queryKey: getNotificationsIdNotificationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationsIdNotification<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.notifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNotificationsIdNotificationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationsIdNotification<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.notifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNotificationsIdNotificationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNotificationsIdNotificationMutationKey() {
  return ['notifications', '/notifications/{idNotification}', 'PUT'] as const
}

export function getPutNotificationsIdNotificationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.notifications>['put']>[0]
      options: Parameters<ReturnType<typeof client.notifications>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNotificationsIdNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNotificationsIdNotification<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.notifications>['put']>[0]
          options: Parameters<ReturnType<typeof client.notifications>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNotificationsIdNotificationMutationOptions<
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

export function getNotificationsIdNotificationBoardQueryKey(
  params: Parameters<typeof client.notifications>[0],
  options: Parameters<ReturnType<typeof client.notifications>['board']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{idNotification}/board', params, keyArgs] as const
}

export function getNotificationsIdNotificationBoardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: Parameters<ReturnType<typeof client.notifications>['board']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['board']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdNotificationBoardQueryKey>
  >({
    queryKey: getNotificationsIdNotificationBoardQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .board.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationsIdNotificationBoard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['board']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationBoardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.notifications>['board']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNotificationsIdNotificationBoardQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationsIdNotificationBoard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['board']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationBoardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.notifications>['board']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNotificationsIdNotificationBoardQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationBoardFieldQueryKey(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>['board']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.notifications>['board']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'notifications',
    '/notifications/{idNotification}/board/{field}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNotificationsIdNotificationBoardFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['board']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications>['board']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>['board']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.notifications>['board']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['board']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdNotificationBoardFieldQueryKey>
  >({
    queryKey: getNotificationsIdNotificationBoardFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .board(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationsIdNotificationBoardField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['board']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications>['board']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>['board']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['board']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationBoardFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.notifications>['board']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNotificationsIdNotificationBoardFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationsIdNotificationBoardField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['board']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications>['board']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>['board']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['board']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationBoardFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.notifications>['board']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNotificationsIdNotificationBoardFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationCardQueryKey(
  params: Parameters<typeof client.notifications>[0],
  options: Parameters<ReturnType<typeof client.notifications>['card']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{idNotification}/card', params, keyArgs] as const
}

export function getNotificationsIdNotificationCardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['card']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['card']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: Parameters<ReturnType<typeof client.notifications>['card']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['card']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdNotificationCardQueryKey>
  >({
    queryKey: getNotificationsIdNotificationCardQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .card.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationsIdNotificationCard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['card']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['card']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['card']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationCardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.notifications>['card']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNotificationsIdNotificationCardQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationsIdNotificationCard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['card']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['card']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['card']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationCardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.notifications>['card']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNotificationsIdNotificationCardQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationCardFieldQueryKey(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>['card']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.notifications>['card']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'notifications',
    '/notifications/{idNotification}/card/{field}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNotificationsIdNotificationCardFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['card']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications>['card']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>['card']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.notifications>['card']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['card']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdNotificationCardFieldQueryKey>
  >({
    queryKey: getNotificationsIdNotificationCardFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .card(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationsIdNotificationCardField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['card']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications>['card']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>['card']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['card']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationCardFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.notifications>['card']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNotificationsIdNotificationCardFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationsIdNotificationCardField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['card']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications>['card']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>['card']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['card']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationCardFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.notifications>['card']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNotificationsIdNotificationCardFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationDisplayQueryKey(
  params: Parameters<typeof client.notifications>[0],
  options: Parameters<ReturnType<typeof client.notifications>['display']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{idNotification}/display', params, keyArgs] as const
}

export function getNotificationsIdNotificationDisplayQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['display']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['display']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: Parameters<ReturnType<typeof client.notifications>['display']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['display']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdNotificationDisplayQueryKey>
  >({
    queryKey: getNotificationsIdNotificationDisplayQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .display.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationsIdNotificationDisplay<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['display']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['display']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['display']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationDisplayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.notifications>['display']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNotificationsIdNotificationDisplayQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationsIdNotificationDisplay<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['display']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['display']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['display']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationDisplayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.notifications>['display']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNotificationsIdNotificationDisplayQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationEntitiesQueryKey(
  params: Parameters<typeof client.notifications>[0],
  options: Parameters<ReturnType<typeof client.notifications>['entities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{idNotification}/entities', params, keyArgs] as const
}

export function getNotificationsIdNotificationEntitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['entities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['entities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: Parameters<ReturnType<typeof client.notifications>['entities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['entities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdNotificationEntitiesQueryKey>
  >({
    queryKey: getNotificationsIdNotificationEntitiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .entities.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationsIdNotificationEntities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['entities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['entities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['entities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.notifications>['entities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNotificationsIdNotificationEntitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationsIdNotificationEntities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['entities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['entities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['entities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.notifications>['entities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNotificationsIdNotificationEntitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationListQueryKey(
  params: Parameters<typeof client.notifications>[0],
  options: Parameters<ReturnType<typeof client.notifications>['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{idNotification}/list', params, keyArgs] as const
}

export function getNotificationsIdNotificationListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: Parameters<ReturnType<typeof client.notifications>['list']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdNotificationListQueryKey>
  >({
    queryKey: getNotificationsIdNotificationListQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .list.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationsIdNotificationList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.notifications>['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNotificationsIdNotificationListQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationsIdNotificationList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.notifications>['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNotificationsIdNotificationListQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationListFieldQueryKey(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>['list']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.notifications>['list']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'notifications',
    '/notifications/{idNotification}/list/{field}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNotificationsIdNotificationListFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['list']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications>['list']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>['list']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.notifications>['list']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['list']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdNotificationListFieldQueryKey>
  >({
    queryKey: getNotificationsIdNotificationListFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .list(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationsIdNotificationListField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['list']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications>['list']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>['list']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['list']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationListFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.notifications>['list']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNotificationsIdNotificationListFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationsIdNotificationListField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['list']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications>['list']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>['list']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['list']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationListFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.notifications>['list']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNotificationsIdNotificationListFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationMemberQueryKey(
  params: Parameters<typeof client.notifications>[0],
  options: Parameters<ReturnType<typeof client.notifications>['member']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{idNotification}/member', params, keyArgs] as const
}

export function getNotificationsIdNotificationMemberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['member']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['member']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: Parameters<ReturnType<typeof client.notifications>['member']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['member']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdNotificationMemberQueryKey>
  >({
    queryKey: getNotificationsIdNotificationMemberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .member.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationsIdNotificationMember<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['member']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['member']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['member']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationMemberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.notifications>['member']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNotificationsIdNotificationMemberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationsIdNotificationMember<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['member']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['member']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['member']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationMemberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.notifications>['member']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNotificationsIdNotificationMemberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationMemberFieldQueryKey(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>['member']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.notifications>['member']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'notifications',
    '/notifications/{idNotification}/member/{field}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNotificationsIdNotificationMemberFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['member']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications>['member']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>['member']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.notifications>['member']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['member']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdNotificationMemberFieldQueryKey>
  >({
    queryKey: getNotificationsIdNotificationMemberFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .member(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationsIdNotificationMemberField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['member']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications>['member']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>['member']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['member']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationMemberFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.notifications>['member']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNotificationsIdNotificationMemberFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationsIdNotificationMemberField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['member']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications>['member']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>['member']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['member']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationMemberFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.notifications>['member']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNotificationsIdNotificationMemberFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationMemberCreatorQueryKey(
  params: Parameters<typeof client.notifications>[0],
  options: Parameters<ReturnType<typeof client.notifications>['memberCreator']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'notifications',
    '/notifications/{idNotification}/memberCreator',
    params,
    keyArgs,
  ] as const
}

export function getNotificationsIdNotificationMemberCreatorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['memberCreator']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['memberCreator']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: Parameters<ReturnType<typeof client.notifications>['memberCreator']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['memberCreator']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdNotificationMemberCreatorQueryKey>
  >({
    queryKey: getNotificationsIdNotificationMemberCreatorQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .memberCreator.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationsIdNotificationMemberCreator<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['memberCreator']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['memberCreator']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['memberCreator']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationMemberCreatorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.notifications>['memberCreator']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNotificationsIdNotificationMemberCreatorQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationsIdNotificationMemberCreator<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['memberCreator']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['memberCreator']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['memberCreator']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationMemberCreatorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.notifications>['memberCreator']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNotificationsIdNotificationMemberCreatorQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationMemberCreatorFieldQueryKey(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>['memberCreator']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.notifications>['memberCreator']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'notifications',
    '/notifications/{idNotification}/memberCreator/{field}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNotificationsIdNotificationMemberCreatorFieldQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications>['memberCreator']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications>['memberCreator']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>['memberCreator']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.notifications>['memberCreator']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.notifications>['memberCreator']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdNotificationMemberCreatorFieldQueryKey>
  >({
    queryKey: getNotificationsIdNotificationMemberCreatorFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .memberCreator(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationsIdNotificationMemberCreatorField<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications>['memberCreator']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications>['memberCreator']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>['memberCreator']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.notifications>['memberCreator']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationMemberCreatorFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.notifications>['memberCreator']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNotificationsIdNotificationMemberCreatorFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationsIdNotificationMemberCreatorField<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications>['memberCreator']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications>['memberCreator']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>['memberCreator']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.notifications>['memberCreator']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationMemberCreatorFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.notifications>['memberCreator']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNotificationsIdNotificationMemberCreatorFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationOrganizationQueryKey(
  params: Parameters<typeof client.notifications>[0],
  options: Parameters<ReturnType<typeof client.notifications>['organization']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{idNotification}/organization', params, keyArgs] as const
}

export function getNotificationsIdNotificationOrganizationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['organization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['organization']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: Parameters<ReturnType<typeof client.notifications>['organization']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['organization']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdNotificationOrganizationQueryKey>
  >({
    queryKey: getNotificationsIdNotificationOrganizationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .organization.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationsIdNotificationOrganization<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['organization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['organization']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['organization']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationOrganizationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.notifications>['organization']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNotificationsIdNotificationOrganizationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationsIdNotificationOrganization<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['organization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['organization']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['organization']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationOrganizationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.notifications>['organization']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNotificationsIdNotificationOrganizationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationOrganizationFieldQueryKey(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>['organization']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.notifications>['organization']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'notifications',
    '/notifications/{idNotification}/organization/{field}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNotificationsIdNotificationOrganizationFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['organization']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications>['organization']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>['organization']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.notifications>['organization']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.notifications>['organization']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdNotificationOrganizationFieldQueryKey>
  >({
    queryKey: getNotificationsIdNotificationOrganizationFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .organization(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationsIdNotificationOrganizationField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['organization']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications>['organization']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>['organization']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.notifications>['organization']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationOrganizationFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.notifications>['organization']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNotificationsIdNotificationOrganizationFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationsIdNotificationOrganizationField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['organization']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications>['organization']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>['organization']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.notifications>['organization']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationOrganizationFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.notifications>['organization']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNotificationsIdNotificationOrganizationFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNotificationsIdNotificationUnreadMutationKey() {
  return ['notifications', '/notifications/{idNotification}/unread', 'PUT'] as const
}

export function getPutNotificationsIdNotificationUnreadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['unread']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['unread']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.notifications>['unread']['put']>[0]
      options: Parameters<ReturnType<typeof client.notifications>['unread']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNotificationsIdNotificationUnreadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications(params).unread.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNotificationsIdNotificationUnread<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['unread']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['unread']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.notifications>['unread']['put']>[0]
          options: Parameters<ReturnType<typeof client.notifications>['unread']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNotificationsIdNotificationUnreadMutationOptions<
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

export function getNotificationsIdNotificationFieldQueryKey(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.notifications>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'notifications',
    '/notifications/{idNotification}/{field}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNotificationsIdNotificationFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.notifications>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdNotificationFieldQueryKey>
  >({
    queryKey: getNotificationsIdNotificationFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationsIdNotificationField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.notifications>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNotificationsIdNotificationFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationsIdNotificationField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdNotificationFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.notifications>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNotificationsIdNotificationFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrganizationsMutationKey() {
  return ['organizations', '/organizations', 'POST'] as const
}

export function getPostOrganizationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.organizations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.organizations.post>[0]
      options: Parameters<typeof client.organizations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.organizations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.organizations.post>[0]
          options: Parameters<typeof client.organizations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationsIdOrgQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{idOrg}', params, keyArgs] as const
}

export function getOrganizationsIdOrgQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdOrgQueryKey>
  >({
    queryKey: getOrganizationsIdOrgQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdOrg<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getOrganizationsIdOrgQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdOrg<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getOrganizationsIdOrgQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutOrganizationsIdOrgMutationKey() {
  return ['organizations', '/organizations/{idOrg}', 'PUT'] as const
}

export function getPutOrganizationsIdOrgMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['put']>[0]
      options: Parameters<ReturnType<typeof client.organizations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsIdOrgMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsIdOrg<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['put']>[0]
          options: Parameters<ReturnType<typeof client.organizations>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOrganizationsIdOrgMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOrganizationsIdOrgMutationKey() {
  return ['organizations', '/organizations/{idOrg}', 'DELETE'] as const
}

export function getDeleteOrganizationsIdOrgMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organizations>['delete']>[0]
      options: Parameters<ReturnType<typeof client.organizations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsIdOrgMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsIdOrg<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.organizations>['delete']>[0]
          options: Parameters<ReturnType<typeof client.organizations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOrganizationsIdOrgMutationOptions<TError, TOnMutateResult>(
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

export function getOrganizationsIdOrgActionsQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{idOrg}/actions', params, keyArgs] as const
}

export function getOrganizationsIdOrgActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['actions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdOrgActionsQueryKey>
  >({
    queryKey: getOrganizationsIdOrgActionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .actions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdOrgActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOrganizationsIdOrgActionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdOrgActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOrganizationsIdOrgActionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsIdOrgBoardsQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['boards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{idOrg}/boards', params, keyArgs] as const
}

export function getOrganizationsIdOrgBoardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['boards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['boards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['boards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['boards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdOrgBoardsQueryKey>
  >({
    queryKey: getOrganizationsIdOrgBoardsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .boards.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdOrgBoards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['boards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['boards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['boards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgBoardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['boards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOrganizationsIdOrgBoardsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdOrgBoards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['boards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['boards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['boards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgBoardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['boards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOrganizationsIdOrgBoardsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsIdOrgBoardsFilterQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['boards']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.organizations>['boards']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{idOrg}/boards/{filter}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsIdOrgBoardsFilterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['boards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['boards']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['boards']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.organizations>['boards']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['boards']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdOrgBoardsFilterQueryKey>
  >({
    queryKey: getOrganizationsIdOrgBoardsFilterQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .boards(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdOrgBoardsFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['boards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['boards']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['boards']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['boards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgBoardsFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.organizations>['boards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOrganizationsIdOrgBoardsFilterQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdOrgBoardsFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['boards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['boards']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['boards']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['boards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgBoardsFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.organizations>['boards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOrganizationsIdOrgBoardsFilterQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsIdOrgDeltasQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['deltas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{idOrg}/deltas', params, keyArgs] as const
}

export function getOrganizationsIdOrgDeltasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['deltas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['deltas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['deltas']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['deltas']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdOrgDeltasQueryKey>
  >({
    queryKey: getOrganizationsIdOrgDeltasQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .deltas.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdOrgDeltas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['deltas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['deltas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['deltas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgDeltasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['deltas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOrganizationsIdOrgDeltasQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdOrgDeltas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['deltas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['deltas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['deltas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgDeltasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['deltas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOrganizationsIdOrgDeltasQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOrganizationsIdOrgDescMutationKey() {
  return ['organizations', '/organizations/{idOrg}/desc', 'PUT'] as const
}

export function getPutOrganizationsIdOrgDescMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['desc']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['desc']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['desc']['put']>[0]
      options: Parameters<ReturnType<typeof client.organizations>['desc']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsIdOrgDescMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).desc.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsIdOrgDesc<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['desc']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['desc']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['desc']['put']>[0]
          options: Parameters<ReturnType<typeof client.organizations>['desc']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOrganizationsIdOrgDescMutationOptions<TError, TOnMutateResult>(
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

export function getPutOrganizationsIdOrgDisplayNameMutationKey() {
  return ['organizations', '/organizations/{idOrg}/displayName', 'PUT'] as const
}

export function getPutOrganizationsIdOrgDisplayNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['displayName']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['displayName']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['displayName']['put']>[0]
      options: Parameters<ReturnType<typeof client.organizations>['displayName']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsIdOrgDisplayNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).displayName.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsIdOrgDisplayName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['displayName']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['displayName']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['displayName']['put']>[0]
          options: Parameters<ReturnType<typeof client.organizations>['displayName']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOrganizationsIdOrgDisplayNameMutationOptions<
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

export function getPostOrganizationsIdOrgLogoMutationKey() {
  return ['organizations', '/organizations/{idOrg}/logo', 'POST'] as const
}

export function getPostOrganizationsIdOrgLogoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['logo']['post']>[0]
      options: Parameters<ReturnType<typeof client.organizations>['logo']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsIdOrgLogoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).logo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsIdOrgLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['logo']['post']>[0]
          options: Parameters<ReturnType<typeof client.organizations>['logo']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationsIdOrgLogoMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteOrganizationsIdOrgLogoMutationKey() {
  return ['organizations', '/organizations/{idOrg}/logo', 'DELETE'] as const
}

export function getDeleteOrganizationsIdOrgLogoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organizations>['logo']['delete']>[0]
      options: Parameters<ReturnType<typeof client.organizations>['logo']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsIdOrgLogoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).logo.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsIdOrgLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.organizations>['logo']['delete']>[0]
          options: Parameters<ReturnType<typeof client.organizations>['logo']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOrganizationsIdOrgLogoMutationOptions<TError, TOnMutateResult>(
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

export function getOrganizationsIdOrgMembersQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{idOrg}/members', params, keyArgs] as const
}

export function getOrganizationsIdOrgMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdOrgMembersQueryKey>
  >({
    queryKey: getOrganizationsIdOrgMembersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .members.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdOrgMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOrganizationsIdOrgMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdOrgMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOrganizationsIdOrgMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOrganizationsIdOrgMembersMutationKey() {
  return ['organizations', '/organizations/{idOrg}/members', 'PUT'] as const
}

export function getPutOrganizationsIdOrgMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['members']['put']>[0]
      options: Parameters<ReturnType<typeof client.organizations>['members']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsIdOrgMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).members.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsIdOrgMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['members']['put']>[0]
          options: Parameters<ReturnType<typeof client.organizations>['members']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOrganizationsIdOrgMembersMutationOptions<TError, TOnMutateResult>(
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

export function getOrganizationsIdOrgMembersFilterQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{idOrg}/members/{filter}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsIdOrgMembersFilterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdOrgMembersFilterQueryKey>
  >({
    queryKey: getOrganizationsIdOrgMembersFilterQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .members(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdOrgMembersFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgMembersFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOrganizationsIdOrgMembersFilterQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdOrgMembersFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgMembersFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOrganizationsIdOrgMembersFilterQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOrganizationsIdOrgMembersIdMemberMutationKey() {
  return ['organizations', '/organizations/{idOrg}/members/{idMember}', 'PUT'] as const
}

export function getPutOrganizationsIdOrgMembersIdMemberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['put']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsIdOrgMembersIdMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).members(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsIdOrgMembersIdMember<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['put']>[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['members']>['put']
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
  const mutationDefaults = getPutOrganizationsIdOrgMembersIdMemberMutationOptions<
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

export function getDeleteOrganizationsIdOrgMembersIdMemberMutationKey() {
  return ['organizations', '/organizations/{idOrg}/members/{idMember}', 'DELETE'] as const
}

export function getDeleteOrganizationsIdOrgMembersIdMemberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['delete']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['members']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsIdOrgMembersIdMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .members(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsIdOrgMembersIdMember<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['members']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['members']>['delete']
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
  const mutationDefaults = getDeleteOrganizationsIdOrgMembersIdMemberMutationOptions<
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

export function getDeleteOrganizationsIdOrgMembersIdMemberAllMutationKey() {
  return ['organizations', '/organizations/{idOrg}/members/{idMember}/all', 'DELETE'] as const
}

export function getDeleteOrganizationsIdOrgMembersIdMemberAllMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsIdOrgMembersIdMemberAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .members(params2)
        .all.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsIdOrgMembersIdMemberAll<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']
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
  const mutationDefaults = getDeleteOrganizationsIdOrgMembersIdMemberAllMutationOptions<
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

export function getOrganizationsIdOrgMembersIdMemberCardsQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['members']>['cards']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{idOrg}/members/{idMember}/cards',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsIdOrgMembersIdMemberCardsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['cards']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['cards']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['members']>['cards']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['cards']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdOrgMembersIdMemberCardsQueryKey>
  >({
    queryKey: getOrganizationsIdOrgMembersIdMemberCardsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .members(params2)
        .cards.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdOrgMembersIdMemberCards<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['cards']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['cards']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.organizations>['members']>['cards']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgMembersIdMemberCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['members']>['cards']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOrganizationsIdOrgMembersIdMemberCardsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdOrgMembersIdMemberCards<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['cards']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['cards']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.organizations>['members']>['cards']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgMembersIdMemberCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['members']>['cards']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOrganizationsIdOrgMembersIdMemberCardsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOrganizationsIdOrgMembersIdMemberDeactivatedMutationKey() {
  return ['organizations', '/organizations/{idOrg}/members/{idMember}/deactivated', 'PUT'] as const
}

export function getPutOrganizationsIdOrgMembersIdMemberDeactivatedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsIdOrgMembersIdMemberDeactivatedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .members(params2)
        .deactivated.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsIdOrgMembersIdMemberDeactivated<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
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
  const mutationDefaults = getPutOrganizationsIdOrgMembersIdMemberDeactivatedMutationOptions<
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

export function getOrganizationsIdOrgMembersInvitedQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['membersInvited']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{idOrg}/membersInvited', params, keyArgs] as const
}

export function getOrganizationsIdOrgMembersInvitedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['membersInvited']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['membersInvited']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['membersInvited']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['membersInvited']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdOrgMembersInvitedQueryKey>
  >({
    queryKey: getOrganizationsIdOrgMembersInvitedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .membersInvited.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdOrgMembersInvited<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['membersInvited']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['membersInvited']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['membersInvited']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgMembersInvitedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['membersInvited']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOrganizationsIdOrgMembersInvitedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdOrgMembersInvited<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['membersInvited']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['membersInvited']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['membersInvited']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgMembersInvitedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['membersInvited']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOrganizationsIdOrgMembersInvitedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsIdOrgMembersInvitedFieldQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['membersInvited']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['membersInvited']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{idOrg}/membersInvited/{field}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsIdOrgMembersInvitedFieldQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['membersInvited']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['membersInvited']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['membersInvited']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['membersInvited']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['membersInvited']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdOrgMembersInvitedFieldQueryKey>
  >({
    queryKey: getOrganizationsIdOrgMembersInvitedFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .membersInvited(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdOrgMembersInvitedField<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['membersInvited']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['membersInvited']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['membersInvited']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['membersInvited']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgMembersInvitedFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['membersInvited']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOrganizationsIdOrgMembersInvitedFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdOrgMembersInvitedField<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['membersInvited']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['membersInvited']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['membersInvited']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['membersInvited']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgMembersInvitedFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['membersInvited']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOrganizationsIdOrgMembersInvitedFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsIdOrgMembershipsQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{idOrg}/memberships', params, keyArgs] as const
}

export function getOrganizationsIdOrgMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdOrgMembershipsQueryKey>
  >({
    queryKey: getOrganizationsIdOrgMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .memberships.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdOrgMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOrganizationsIdOrgMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdOrgMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOrganizationsIdOrgMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsIdOrgMembershipsIdMembershipQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['memberships']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{idOrg}/memberships/{idMembership}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsIdOrgMembershipsIdMembershipQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['memberships']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdOrgMembershipsIdMembershipQueryKey>
  >({
    queryKey: getOrganizationsIdOrgMembershipsIdMembershipQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .memberships(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdOrgMembershipsIdMembership<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['memberships']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgMembershipsIdMembershipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOrganizationsIdOrgMembershipsIdMembershipQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdOrgMembershipsIdMembership<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['memberships']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgMembershipsIdMembershipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOrganizationsIdOrgMembershipsIdMembershipQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOrganizationsIdOrgMembershipsIdMembershipMutationKey() {
  return ['organizations', '/organizations/{idOrg}/memberships/{idMembership}', 'PUT'] as const
}

export function getPutOrganizationsIdOrgMembershipsIdMembershipMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['memberships']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organizations>['memberships']>['put']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['memberships']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsIdOrgMembershipsIdMembershipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .memberships(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsIdOrgMembershipsIdMembership<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['memberships']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['memberships']>['put']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['memberships']>['put']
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
  const mutationDefaults = getPutOrganizationsIdOrgMembershipsIdMembershipMutationOptions<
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

export function getPutOrganizationsIdOrgNameMutationKey() {
  return ['organizations', '/organizations/{idOrg}/name', 'PUT'] as const
}

export function getPutOrganizationsIdOrgNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['name']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['name']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['name']['put']>[0]
      options: Parameters<ReturnType<typeof client.organizations>['name']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsIdOrgNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).name.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsIdOrgName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['name']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['name']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['name']['put']>[0]
          options: Parameters<ReturnType<typeof client.organizations>['name']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOrganizationsIdOrgNameMutationOptions<TError, TOnMutateResult>(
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

export function getPutOrganizationsIdOrgPrefsAssociatedDomainMutationKey() {
  return ['organizations', '/organizations/{idOrg}/prefs/associatedDomain', 'PUT'] as const
}

export function getPutOrganizationsIdOrgPrefsAssociatedDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['prefs']['associatedDomain']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['prefs']['associatedDomain']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.organizations>['prefs']['associatedDomain']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.organizations>['prefs']['associatedDomain']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsIdOrgPrefsAssociatedDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .prefs.associatedDomain.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsIdOrgPrefsAssociatedDomain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['prefs']['associatedDomain']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.organizations>['prefs']['associatedDomain']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.organizations>['prefs']['associatedDomain']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.organizations>['prefs']['associatedDomain']['put']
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
  const mutationDefaults = getPutOrganizationsIdOrgPrefsAssociatedDomainMutationOptions<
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

export function getDeleteOrganizationsIdOrgPrefsAssociatedDomainMutationKey() {
  return ['organizations', '/organizations/{idOrg}/prefs/associatedDomain', 'DELETE'] as const
}

export function getDeleteOrganizationsIdOrgPrefsAssociatedDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsIdOrgPrefsAssociatedDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .prefs.associatedDomain.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsIdOrgPrefsAssociatedDomain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']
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
  const mutationDefaults = getDeleteOrganizationsIdOrgPrefsAssociatedDomainMutationOptions<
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

export function getPutOrganizationsIdOrgPrefsBoardVisibilityRestrictOrgMutationKey() {
  return [
    'organizations',
    '/organizations/{idOrg}/prefs/boardVisibilityRestrict/org',
    'PUT',
  ] as const
}

export function getPutOrganizationsIdOrgPrefsBoardVisibilityRestrictOrgMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.organizations>['prefs']['boardVisibilityRestrict']['org']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.organizations>['prefs']['boardVisibilityRestrict']['org']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.organizations>['prefs']['boardVisibilityRestrict']['org']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.organizations>['prefs']['boardVisibilityRestrict']['org']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsIdOrgPrefsBoardVisibilityRestrictOrgMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .prefs.boardVisibilityRestrict.org.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsIdOrgPrefsBoardVisibilityRestrictOrg<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.organizations>['prefs']['boardVisibilityRestrict']['org']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.organizations
              >['prefs']['boardVisibilityRestrict']['org']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.organizations
            >['prefs']['boardVisibilityRestrict']['org']['put']
          >[0]
          options: Parameters<
            ReturnType<
              typeof client.organizations
            >['prefs']['boardVisibilityRestrict']['org']['put']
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
  const mutationDefaults = getPutOrganizationsIdOrgPrefsBoardVisibilityRestrictOrgMutationOptions<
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

export function getPutOrganizationsIdOrgPrefsBoardVisibilityRestrictPrivateMutationKey() {
  return [
    'organizations',
    '/organizations/{idOrg}/prefs/boardVisibilityRestrict/private',
    'PUT',
  ] as const
}

export function getPutOrganizationsIdOrgPrefsBoardVisibilityRestrictPrivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.organizations
        >['prefs']['boardVisibilityRestrict']['private']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.organizations
          >['prefs']['boardVisibilityRestrict']['private']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.organizations
        >['prefs']['boardVisibilityRestrict']['private']['put']
      >[0]
      options: Parameters<
        ReturnType<
          typeof client.organizations
        >['prefs']['boardVisibilityRestrict']['private']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsIdOrgPrefsBoardVisibilityRestrictPrivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .prefs.boardVisibilityRestrict.private.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsIdOrgPrefsBoardVisibilityRestrictPrivate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.organizations
        >['prefs']['boardVisibilityRestrict']['private']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.organizations
              >['prefs']['boardVisibilityRestrict']['private']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.organizations
            >['prefs']['boardVisibilityRestrict']['private']['put']
          >[0]
          options: Parameters<
            ReturnType<
              typeof client.organizations
            >['prefs']['boardVisibilityRestrict']['private']['put']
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
  const mutationDefaults =
    getPutOrganizationsIdOrgPrefsBoardVisibilityRestrictPrivateMutationOptions<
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

export function getPutOrganizationsIdOrgPrefsBoardVisibilityRestrictPublicMutationKey() {
  return [
    'organizations',
    '/organizations/{idOrg}/prefs/boardVisibilityRestrict/public',
    'PUT',
  ] as const
}

export function getPutOrganizationsIdOrgPrefsBoardVisibilityRestrictPublicMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.organizations>['prefs']['boardVisibilityRestrict']['public']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.organizations
          >['prefs']['boardVisibilityRestrict']['public']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.organizations>['prefs']['boardVisibilityRestrict']['public']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.organizations>['prefs']['boardVisibilityRestrict']['public']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsIdOrgPrefsBoardVisibilityRestrictPublicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .prefs.boardVisibilityRestrict.public.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsIdOrgPrefsBoardVisibilityRestrictPublic<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.organizations>['prefs']['boardVisibilityRestrict']['public']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.organizations
              >['prefs']['boardVisibilityRestrict']['public']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.organizations
            >['prefs']['boardVisibilityRestrict']['public']['put']
          >[0]
          options: Parameters<
            ReturnType<
              typeof client.organizations
            >['prefs']['boardVisibilityRestrict']['public']['put']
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
  const mutationDefaults =
    getPutOrganizationsIdOrgPrefsBoardVisibilityRestrictPublicMutationOptions<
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

export function getPutOrganizationsIdOrgPrefsExternalMembersDisabledMutationKey() {
  return ['organizations', '/organizations/{idOrg}/prefs/externalMembersDisabled', 'PUT'] as const
}

export function getPutOrganizationsIdOrgPrefsExternalMembersDisabledMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['prefs']['externalMembersDisabled']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.organizations>['prefs']['externalMembersDisabled']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.organizations>['prefs']['externalMembersDisabled']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.organizations>['prefs']['externalMembersDisabled']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsIdOrgPrefsExternalMembersDisabledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .prefs.externalMembersDisabled.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsIdOrgPrefsExternalMembersDisabled<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['prefs']['externalMembersDisabled']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.organizations>['prefs']['externalMembersDisabled']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.organizations>['prefs']['externalMembersDisabled']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.organizations>['prefs']['externalMembersDisabled']['put']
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
  const mutationDefaults = getPutOrganizationsIdOrgPrefsExternalMembersDisabledMutationOptions<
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

export function getPutOrganizationsIdOrgPrefsGoogleAppsVersionMutationKey() {
  return ['organizations', '/organizations/{idOrg}/prefs/googleAppsVersion', 'PUT'] as const
}

export function getPutOrganizationsIdOrgPrefsGoogleAppsVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['prefs']['googleAppsVersion']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['prefs']['googleAppsVersion']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.organizations>['prefs']['googleAppsVersion']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.organizations>['prefs']['googleAppsVersion']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsIdOrgPrefsGoogleAppsVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .prefs.googleAppsVersion.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsIdOrgPrefsGoogleAppsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['prefs']['googleAppsVersion']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.organizations>['prefs']['googleAppsVersion']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.organizations>['prefs']['googleAppsVersion']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.organizations>['prefs']['googleAppsVersion']['put']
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
  const mutationDefaults = getPutOrganizationsIdOrgPrefsGoogleAppsVersionMutationOptions<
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

export function getPutOrganizationsIdOrgPrefsOrgInviteRestrictMutationKey() {
  return ['organizations', '/organizations/{idOrg}/prefs/orgInviteRestrict', 'PUT'] as const
}

export function getPutOrganizationsIdOrgPrefsOrgInviteRestrictMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsIdOrgPrefsOrgInviteRestrictMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .prefs.orgInviteRestrict.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsIdOrgPrefsOrgInviteRestrict<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['put']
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
  const mutationDefaults = getPutOrganizationsIdOrgPrefsOrgInviteRestrictMutationOptions<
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

export function getDeleteOrganizationsIdOrgPrefsOrgInviteRestrictMutationKey() {
  return ['organizations', '/organizations/{idOrg}/prefs/orgInviteRestrict', 'DELETE'] as const
}

export function getDeleteOrganizationsIdOrgPrefsOrgInviteRestrictMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsIdOrgPrefsOrgInviteRestrictMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .prefs.orgInviteRestrict.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsIdOrgPrefsOrgInviteRestrict<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']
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
  const mutationDefaults = getDeleteOrganizationsIdOrgPrefsOrgInviteRestrictMutationOptions<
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

export function getPutOrganizationsIdOrgPrefsPermissionLevelMutationKey() {
  return ['organizations', '/organizations/{idOrg}/prefs/permissionLevel', 'PUT'] as const
}

export function getPutOrganizationsIdOrgPrefsPermissionLevelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['prefs']['permissionLevel']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['prefs']['permissionLevel']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.organizations>['prefs']['permissionLevel']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.organizations>['prefs']['permissionLevel']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsIdOrgPrefsPermissionLevelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .prefs.permissionLevel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsIdOrgPrefsPermissionLevel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['prefs']['permissionLevel']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.organizations>['prefs']['permissionLevel']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.organizations>['prefs']['permissionLevel']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.organizations>['prefs']['permissionLevel']['put']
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
  const mutationDefaults = getPutOrganizationsIdOrgPrefsPermissionLevelMutationOptions<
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

export function getPutOrganizationsIdOrgWebsiteMutationKey() {
  return ['organizations', '/organizations/{idOrg}/website', 'PUT'] as const
}

export function getPutOrganizationsIdOrgWebsiteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['website']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['website']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['website']['put']>[0]
      options: Parameters<ReturnType<typeof client.organizations>['website']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsIdOrgWebsiteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).website.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsIdOrgWebsite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['website']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['website']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['website']['put']>[0]
          options: Parameters<ReturnType<typeof client.organizations>['website']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOrganizationsIdOrgWebsiteMutationOptions<TError, TOnMutateResult>(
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

export function getOrganizationsIdOrgFieldQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.organizations>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{idOrg}/{field}', params, params2, keyArgs] as const
}

export function getOrganizationsIdOrgFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.organizations>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdOrgFieldQueryKey>
  >({
    queryKey: getOrganizationsIdOrgFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdOrgField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.organizations>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOrganizationsIdOrgFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdOrgField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOrgFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.organizations>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOrganizationsIdOrgFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSearchQueryKey(options: Parameters<typeof client.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search', keyArgs] as const
}

export function getSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(options: Parameters<typeof client.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchQueryKey>
  >({
    queryKey: getSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSearchMembersQueryKey(options: Parameters<typeof client.search.members.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/members', keyArgs] as const
}

export function getSearchMembersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.members.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.members.get>>['error'], null>,
>(options: Parameters<typeof client.search.members.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.members.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchMembersQueryKey>
  >({
    queryKey: getSearchMembersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.members.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSearchMembers<
  TData = Extract<Awaited<ReturnType<typeof client.search.members.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.members.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.members.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.members.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSearchMembersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearchMembers<
  TData = Extract<Awaited<ReturnType<typeof client.search.members.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.members.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.members.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.members.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSearchMembersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSessionsMutationKey() {
  return ['sessions', '/sessions', 'POST'] as const
}

export function getPostSessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sessions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sessions.post>[0]
      options: Parameters<typeof client.sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sessions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sessions.post>[0]
          options: Parameters<typeof client.sessions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSessionsSocketQueryKey(
  options: Parameters<typeof client.sessions.socket.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sessions', '/sessions/socket', keyArgs] as const
}

export function getSessionsSocketQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sessions.socket.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.socket.get>>['error'], null>,
>(options: Parameters<typeof client.sessions.socket.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sessions.socket.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSessionsSocketQueryKey>
  >({
    queryKey: getSessionsSocketQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sessions.socket.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSessionsSocket<
  TData = Extract<Awaited<ReturnType<typeof client.sessions.socket.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.socket.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sessions.socket.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSessionsSocketQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sessions.socket.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSessionsSocketQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSessionsSocket<
  TData = Extract<Awaited<ReturnType<typeof client.sessions.socket.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.socket.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sessions.socket.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSessionsSocketQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sessions.socket.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSessionsSocketQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutSessionsIdSessionMutationKey() {
  return ['sessions', '/sessions/{idSession}', 'PUT'] as const
}

export function getPutSessionsIdSessionMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sessions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sessions>['put']>[0]
      options: Parameters<ReturnType<typeof client.sessions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSessionsIdSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sessions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSessionsIdSession<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sessions>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sessions>['put']>[0]
          options: Parameters<ReturnType<typeof client.sessions>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSessionsIdSessionMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSessionsIdSessionStatusMutationKey() {
  return ['sessions', '/sessions/{idSession}/status', 'PUT'] as const
}

export function getPutSessionsIdSessionStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sessions>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sessions>['status']['put']>[0]
      options: Parameters<ReturnType<typeof client.sessions>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSessionsIdSessionStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sessions(params).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSessionsIdSessionStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sessions>['status']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sessions>['status']['put']>[0]
          options: Parameters<ReturnType<typeof client.sessions>['status']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSessionsIdSessionStatusMutationOptions<TError, TOnMutateResult>(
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

export function getTokensTokenQueryKey(
  params: Parameters<typeof client.tokens>[0],
  options: Parameters<ReturnType<typeof client.tokens>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tokens', '/tokens/{token}', params, keyArgs] as const
}

export function getTokensTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tokens>[0],
  options: Parameters<ReturnType<typeof client.tokens>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTokensTokenQueryKey>
  >({
    queryKey: getTokensTokenQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tokens(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTokensToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tokens>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tokens>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTokensTokenQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTokensToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tokens>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tokens>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTokensTokenQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteTokensTokenMutationKey() {
  return ['tokens', '/tokens/{token}', 'DELETE'] as const
}

export function getDeleteTokensTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tokens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tokens>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tokens>['delete']>[0]
      options: Parameters<ReturnType<typeof client.tokens>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTokensTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tokens(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTokensToken<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tokens>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tokens>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.tokens>['delete']>[0]
          options: Parameters<ReturnType<typeof client.tokens>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTokensTokenMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTokensTokenMemberQueryKey(
  params: Parameters<typeof client.tokens>[0],
  options: Parameters<ReturnType<typeof client.tokens>['member']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tokens', '/tokens/{token}/member', params, keyArgs] as const
}

export function getTokensTokenMemberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['member']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['member']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  options: Parameters<ReturnType<typeof client.tokens>['member']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tokens>['member']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTokensTokenMemberQueryKey>
  >({
    queryKey: getTokensTokenMemberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tokens(params)
        .member.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTokensTokenMember<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['member']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['member']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tokens>['member']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensTokenMemberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tokens>['member']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTokensTokenMemberQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTokensTokenMember<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['member']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['member']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tokens>['member']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensTokenMemberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tokens>['member']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTokensTokenMemberQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTokensTokenMemberFieldQueryKey(
  params: Parameters<typeof client.tokens>[0],
  params2: Parameters<ReturnType<typeof client.tokens>['member']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.tokens>['member']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tokens', '/tokens/{token}/member/{field}', params, params2, keyArgs] as const
}

export function getTokensTokenMemberFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['member']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['member']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  params2: Parameters<ReturnType<typeof client.tokens>['member']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.tokens>['member']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['member']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTokensTokenMemberFieldQueryKey>
  >({
    queryKey: getTokensTokenMemberFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tokens(params)
        .member(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTokensTokenMemberField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['member']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['member']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  params2: Parameters<ReturnType<typeof client.tokens>['member']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['member']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensTokenMemberFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.tokens>['member']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getTokensTokenMemberFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTokensTokenMemberField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['member']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['member']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  params2: Parameters<ReturnType<typeof client.tokens>['member']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['member']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensTokenMemberFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.tokens>['member']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getTokensTokenMemberFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTokensTokenWebhooksQueryKey(
  params: Parameters<typeof client.tokens>[0],
  options: Parameters<ReturnType<typeof client.tokens>['webhooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tokens', '/tokens/{token}/webhooks', params, keyArgs] as const
}

export function getTokensTokenWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  options: Parameters<ReturnType<typeof client.tokens>['webhooks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTokensTokenWebhooksQueryKey>
  >({
    queryKey: getTokensTokenWebhooksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tokens(params)
        .webhooks.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTokensTokenWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensTokenWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tokens>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getTokensTokenWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTokensTokenWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensTokenWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tokens>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getTokensTokenWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTokensTokenWebhooksMutationKey() {
  return ['tokens', '/tokens/{token}/webhooks', 'PUT'] as const
}

export function getPutTokensTokenWebhooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tokens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tokens>['webhooks']['put']>[0]
      options: Parameters<ReturnType<typeof client.tokens>['webhooks']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTokensTokenWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tokens(params).webhooks.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTokensTokenWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tokens>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tokens>['webhooks']['put']>[0]
          options: Parameters<ReturnType<typeof client.tokens>['webhooks']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTokensTokenWebhooksMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTokensTokenWebhooksMutationKey() {
  return ['tokens', '/tokens/{token}/webhooks', 'POST'] as const
}

export function getPostTokensTokenWebhooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tokens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tokens>['webhooks']['post']>[0]
      options: Parameters<ReturnType<typeof client.tokens>['webhooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTokensTokenWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tokens(params).webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTokensTokenWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tokens>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tokens>['webhooks']['post']>[0]
          options: Parameters<ReturnType<typeof client.tokens>['webhooks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTokensTokenWebhooksMutationOptions<TError, TOnMutateResult>(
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

export function getTokensTokenWebhooksIdWebhookQueryKey(
  params: Parameters<typeof client.tokens>[0],
  params2: Parameters<ReturnType<typeof client.tokens>['webhooks']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tokens', '/tokens/{token}/webhooks/{idWebhook}', params, params2, keyArgs] as const
}

export function getTokensTokenWebhooksIdWebhookQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  params2: Parameters<ReturnType<typeof client.tokens>['webhooks']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTokensTokenWebhooksIdWebhookQueryKey>
  >({
    queryKey: getTokensTokenWebhooksIdWebhookQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tokens(params)
        .webhooks(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTokensTokenWebhooksIdWebhook<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  params2: Parameters<ReturnType<typeof client.tokens>['webhooks']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensTokenWebhooksIdWebhookQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getTokensTokenWebhooksIdWebhookQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTokensTokenWebhooksIdWebhook<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  params2: Parameters<ReturnType<typeof client.tokens>['webhooks']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensTokenWebhooksIdWebhookQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getTokensTokenWebhooksIdWebhookQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteTokensTokenWebhooksIdWebhookMutationKey() {
  return ['tokens', '/tokens/{token}/webhooks/{idWebhook}', 'DELETE'] as const
}

export function getDeleteTokensTokenWebhooksIdWebhookMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tokens>[0],
  params2: Parameters<ReturnType<typeof client.tokens>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTokensTokenWebhooksIdWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tokens(params).webhooks(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTokensTokenWebhooksIdWebhook<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tokens>[0],
  params2: Parameters<ReturnType<typeof client.tokens>['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTokensTokenWebhooksIdWebhookMutationOptions<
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

export function getTokensTokenFieldQueryKey(
  params: Parameters<typeof client.tokens>[0],
  params2: Parameters<ReturnType<typeof client.tokens>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.tokens>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tokens', '/tokens/{token}/{field}', params, params2, keyArgs] as const
}

export function getTokensTokenFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  params2: Parameters<ReturnType<typeof client.tokens>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.tokens>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTokensTokenFieldQueryKey>
  >({
    queryKey: getTokensTokenFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tokens(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTokensTokenField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  params2: Parameters<ReturnType<typeof client.tokens>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensTokenFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.tokens>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getTokensTokenFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTokensTokenField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  params2: Parameters<ReturnType<typeof client.tokens>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensTokenFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.tokens>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getTokensTokenFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTypesIdQueryKey(
  params: Parameters<typeof client.types>[0],
  options: Parameters<ReturnType<typeof client.types>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['types', '/types/{id}', params, keyArgs] as const
}

export function getTypesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.types>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.types>[0],
  options: Parameters<ReturnType<typeof client.types>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.types>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTypesIdQueryKey>
  >({
    queryKey: getTypesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .types(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.types>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.types>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.types>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTypesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.types>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.types>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.types>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTypesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
      options: Parameters<typeof client.webhooks.post>[1]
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.webhooks.post>[0]
          options: Parameters<typeof client.webhooks.post>[1]
        },
        TOnMutateResult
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

export function getPutWebhooksIndexMutationKey() {
  return ['webhooks', '/webhooks/', 'PUT'] as const
}

export function getPutWebhooksIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.put>[0]
      options: Parameters<typeof client.webhooks.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebhooksIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebhooksIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.webhooks.put>[0]
          options: Parameters<typeof client.webhooks.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWebhooksIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebhooksIdWebhookQueryKey(
  params: Parameters<typeof client.webhooks>[0],
  options: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks/{idWebhook}', params, keyArgs] as const
}

export function getWebhooksIdWebhookQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksIdWebhookQueryKey>
  >({
    queryKey: getWebhooksIdWebhookQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksIdWebhook<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksIdWebhookQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWebhooksIdWebhookQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooksIdWebhook<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksIdWebhookQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWebhooksIdWebhookQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutWebhooksIdWebhookMutationKey() {
  return ['webhooks', '/webhooks/{idWebhook}', 'PUT'] as const
}

export function getPutWebhooksIdWebhookMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
      options: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebhooksIdWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebhooksIdWebhook<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
          options: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWebhooksIdWebhookMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWebhooksIdWebhookMutationKey() {
  return ['webhooks', '/webhooks/{idWebhook}', 'DELETE'] as const
}

export function getDeleteWebhooksIdWebhookMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
      options: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksIdWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksIdWebhook<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
          options: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebhooksIdWebhookMutationOptions<TError, TOnMutateResult>(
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

export function getPutWebhooksIdWebhookActiveMutationKey() {
  return ['webhooks', '/webhooks/{idWebhook}/active', 'PUT'] as const
}

export function getPutWebhooksIdWebhookActiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['active']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['active']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['active']['put']>[0]
      options: Parameters<ReturnType<typeof client.webhooks>['active']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebhooksIdWebhookActiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).active.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebhooksIdWebhookActive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['active']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['active']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webhooks>['active']['put']>[0]
          options: Parameters<ReturnType<typeof client.webhooks>['active']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWebhooksIdWebhookActiveMutationOptions<TError, TOnMutateResult>(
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

export function getPutWebhooksIdWebhookCallbackURLMutationKey() {
  return ['webhooks', '/webhooks/{idWebhook}/callbackURL', 'PUT'] as const
}

export function getPutWebhooksIdWebhookCallbackURLMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['callbackURL']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['callbackURL']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['callbackURL']['put']>[0]
      options: Parameters<ReturnType<typeof client.webhooks>['callbackURL']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebhooksIdWebhookCallbackURLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).callbackURL.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebhooksIdWebhookCallbackURL<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['callbackURL']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['callbackURL']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webhooks>['callbackURL']['put']>[0]
          options: Parameters<ReturnType<typeof client.webhooks>['callbackURL']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWebhooksIdWebhookCallbackURLMutationOptions<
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

export function getPutWebhooksIdWebhookDescriptionMutationKey() {
  return ['webhooks', '/webhooks/{idWebhook}/description', 'PUT'] as const
}

export function getPutWebhooksIdWebhookDescriptionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['description']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['description']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['description']['put']>[0]
      options: Parameters<ReturnType<typeof client.webhooks>['description']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebhooksIdWebhookDescriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).description.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebhooksIdWebhookDescription<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['description']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['description']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webhooks>['description']['put']>[0]
          options: Parameters<ReturnType<typeof client.webhooks>['description']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWebhooksIdWebhookDescriptionMutationOptions<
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

export function getPutWebhooksIdWebhookIdModelMutationKey() {
  return ['webhooks', '/webhooks/{idWebhook}/idModel', 'PUT'] as const
}

export function getPutWebhooksIdWebhookIdModelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['idModel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['idModel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['idModel']['put']>[0]
      options: Parameters<ReturnType<typeof client.webhooks>['idModel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebhooksIdWebhookIdModelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).idModel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebhooksIdWebhookIdModel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['idModel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['idModel']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webhooks>['idModel']['put']>[0]
          options: Parameters<ReturnType<typeof client.webhooks>['idModel']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWebhooksIdWebhookIdModelMutationOptions<TError, TOnMutateResult>(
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

export function getWebhooksIdWebhookFieldQueryKey(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks/{idWebhook}/{field}', params, params2, keyArgs] as const
}

export function getWebhooksIdWebhookFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksIdWebhookFieldQueryKey>
  >({
    queryKey: getWebhooksIdWebhookFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksIdWebhookField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksIdWebhookFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getWebhooksIdWebhookFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWebhooksIdWebhookField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksIdWebhookFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getWebhooksIdWebhookFieldQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
