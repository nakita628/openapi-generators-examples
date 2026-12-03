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
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: Parameters<ReturnType<typeof client.actions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}', toValue(params), keyArgs] as const
}

export function getActionsIdActionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: Parameters<ReturnType<typeof client.actions>['get']>[0],
) {
  return {
    queryKey: computed(() => getActionsIdActionQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .actions(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useActionsIdAction<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionsIdActionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.actions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getActionsIdActionQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .actions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutActionsIdActionMutationKey() {
  return ['actions', '/actions/{idAction}', 'PUT'] as const
}

export function getPutActionsIdActionMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>) {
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
      const { data, error } = await client.actions(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutActionsIdAction<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>) {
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
      const { data, error } = await client.actions(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteActionsIdAction<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: Parameters<ReturnType<typeof client.actions>['board']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/board', toValue(params), keyArgs] as const
}

export function getActionsIdActionBoardQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: Parameters<ReturnType<typeof client.actions>['board']['get']>[0],
) {
  return {
    queryKey: computed(() => getActionsIdActionBoardQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .actions(toValue(params))
        .board.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actions>['board']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actions>['board']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionsIdActionBoardQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getActionsIdActionBoardQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .actions(toValue(params))
          .board.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getActionsIdActionBoardFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.actions>['board']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.actions>['board']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'actions',
    '/actions/{idAction}/board/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getActionsIdActionBoardFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.actions>['board']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.actions>['board']>['get']>[0],
) {
  return {
    queryKey: computed(() => getActionsIdActionBoardFieldQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .actions(toValue(params))
        .board(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.actions>['board']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['board']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['board']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionsIdActionBoardFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getActionsIdActionBoardFieldQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .actions(toValue(params))
          .board(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getActionsIdActionCardQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: Parameters<ReturnType<typeof client.actions>['card']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/card', toValue(params), keyArgs] as const
}

export function getActionsIdActionCardQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: Parameters<ReturnType<typeof client.actions>['card']['get']>[0],
) {
  return {
    queryKey: computed(() => getActionsIdActionCardQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .actions(toValue(params))
        .card.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actions>['card']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actions>['card']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionsIdActionCardQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getActionsIdActionCardQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .actions(toValue(params))
          .card.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getActionsIdActionCardFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.actions>['card']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.actions>['card']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'actions',
    '/actions/{idAction}/card/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getActionsIdActionCardFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.actions>['card']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.actions>['card']>['get']>[0],
) {
  return {
    queryKey: computed(() => getActionsIdActionCardFieldQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .actions(toValue(params))
        .card(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.actions>['card']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['card']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['card']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionsIdActionCardFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getActionsIdActionCardFieldQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .actions(toValue(params))
          .card(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getActionsIdActionDisplayQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: Parameters<ReturnType<typeof client.actions>['display']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/display', toValue(params), keyArgs] as const
}

export function getActionsIdActionDisplayQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: Parameters<ReturnType<typeof client.actions>['display']['get']>[0],
) {
  return {
    queryKey: computed(() => getActionsIdActionDisplayQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .actions(toValue(params))
        .display.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actions>['display']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actions>['display']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionsIdActionDisplayQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getActionsIdActionDisplayQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .actions(toValue(params))
          .display.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getActionsIdActionEntitiesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: Parameters<ReturnType<typeof client.actions>['entities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/entities', toValue(params), keyArgs] as const
}

export function getActionsIdActionEntitiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: Parameters<ReturnType<typeof client.actions>['entities']['get']>[0],
) {
  return {
    queryKey: computed(() => getActionsIdActionEntitiesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .actions(toValue(params))
        .entities.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actions>['entities']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actions>['entities']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionsIdActionEntitiesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getActionsIdActionEntitiesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .actions(toValue(params))
          .entities.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getActionsIdActionListQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: Parameters<ReturnType<typeof client.actions>['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/list', toValue(params), keyArgs] as const
}

export function getActionsIdActionListQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: Parameters<ReturnType<typeof client.actions>['list']['get']>[0],
) {
  return {
    queryKey: computed(() => getActionsIdActionListQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .actions(toValue(params))
        .list.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actions>['list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actions>['list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionsIdActionListQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getActionsIdActionListQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .actions(toValue(params))
          .list.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getActionsIdActionListFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.actions>['list']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.actions>['list']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'actions',
    '/actions/{idAction}/list/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getActionsIdActionListFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.actions>['list']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.actions>['list']>['get']>[0],
) {
  return {
    queryKey: computed(() => getActionsIdActionListFieldQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .actions(toValue(params))
        .list(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.actions>['list']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['list']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['list']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionsIdActionListFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getActionsIdActionListFieldQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .actions(toValue(params))
          .list(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getActionsIdActionMemberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: Parameters<ReturnType<typeof client.actions>['member']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/member', toValue(params), keyArgs] as const
}

export function getActionsIdActionMemberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: Parameters<ReturnType<typeof client.actions>['member']['get']>[0],
) {
  return {
    queryKey: computed(() => getActionsIdActionMemberQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .actions(toValue(params))
        .member.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actions>['member']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actions>['member']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionsIdActionMemberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getActionsIdActionMemberQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .actions(toValue(params))
          .member.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getActionsIdActionMemberFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.actions>['member']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.actions>['member']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'actions',
    '/actions/{idAction}/member/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getActionsIdActionMemberFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.actions>['member']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.actions>['member']>['get']>[0],
) {
  return {
    queryKey: computed(() => getActionsIdActionMemberFieldQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .actions(toValue(params))
        .member(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.actions>['member']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['member']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['member']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionsIdActionMemberFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getActionsIdActionMemberFieldQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .actions(toValue(params))
          .member(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getActionsIdActionMemberCreatorQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: Parameters<ReturnType<typeof client.actions>['memberCreator']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/memberCreator', toValue(params), keyArgs] as const
}

export function getActionsIdActionMemberCreatorQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: Parameters<ReturnType<typeof client.actions>['memberCreator']['get']>[0],
) {
  return {
    queryKey: computed(() => getActionsIdActionMemberCreatorQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .actions(toValue(params))
        .memberCreator.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actions>['memberCreator']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actions>['memberCreator']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionsIdActionMemberCreatorQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getActionsIdActionMemberCreatorQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .actions(toValue(params))
          .memberCreator.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getActionsIdActionMemberCreatorFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.actions>['memberCreator']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.actions>['memberCreator']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'actions',
    '/actions/{idAction}/memberCreator/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getActionsIdActionMemberCreatorFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.actions>['memberCreator']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.actions>['memberCreator']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getActionsIdActionMemberCreatorFieldQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .actions(toValue(params))
        .memberCreator(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.actions>['memberCreator']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.actions>['memberCreator']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.actions>['memberCreator']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getActionsIdActionMemberCreatorFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getActionsIdActionMemberCreatorFieldQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .actions(toValue(params))
          .memberCreator(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getActionsIdActionOrganizationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: Parameters<ReturnType<typeof client.actions>['organization']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/organization', toValue(params), keyArgs] as const
}

export function getActionsIdActionOrganizationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: Parameters<ReturnType<typeof client.actions>['organization']['get']>[0],
) {
  return {
    queryKey: computed(() => getActionsIdActionOrganizationQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .actions(toValue(params))
        .organization.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actions>['organization']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actions>['organization']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionsIdActionOrganizationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getActionsIdActionOrganizationQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .actions(toValue(params))
          .organization.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getActionsIdActionOrganizationFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.actions>['organization']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.actions>['organization']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'actions',
    '/actions/{idAction}/organization/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getActionsIdActionOrganizationFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.actions>['organization']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.actions>['organization']>['get']>[0],
) {
  return {
    queryKey: computed(() => getActionsIdActionOrganizationFieldQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .actions(toValue(params))
        .organization(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.actions>['organization']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.actions>['organization']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.actions>['organization']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getActionsIdActionOrganizationFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getActionsIdActionOrganizationFieldQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .actions(toValue(params))
          .organization(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>) {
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
      const { data, error } = await client.actions(toValue(params)).text.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.actions>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.actions>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'actions',
    '/actions/{idAction}/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getActionsIdActionFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.actions>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.actions>>['get']>[0],
) {
  return {
    queryKey: computed(() => getActionsIdActionFieldQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .actions(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.actions>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionsIdActionFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getActionsIdActionFieldQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .actions(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBatchQueryKey(options: Parameters<typeof client.batch.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['batch', '/batch', keyArgs] as const
}

export function getBatchQueryOptions(options: Parameters<typeof client.batch.get>[0]) {
  return {
    queryKey: getBatchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.batch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBatch<
  TData = Extract<Awaited<ReturnType<typeof client.batch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.batch.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.batch.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.batch.get>>, { error: null }>['data'],
          ReturnType<typeof getBatchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.batch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBatchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.batch.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.boards.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.boards.post>[0]
            options: Parameters<typeof client.boards.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}', toValue(params), keyArgs] as const
}

export function getBoardsIdBoardQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['get']>[0],
) {
  return {
    queryKey: computed(() => getBoardsIdBoardQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBoardsIdBoard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsIdBoardQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBoardsIdBoardQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutBoardsIdBoardMutationKey() {
  return ['boards', '/boards/{idBoard}', 'PUT'] as const
}

export function getPutBoardsIdBoardMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client.boards(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBoardsIdBoard<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/actions', toValue(params), keyArgs] as const
}

export function getBoardsIdBoardActionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['actions']['get']>[0],
) {
  return {
    queryKey: computed(() => getBoardsIdBoardActionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .actions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['actions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['actions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsIdBoardActionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBoardsIdBoardActionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .actions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBoardsIdBoardBoardStarsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['boardStars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/boardStars', toValue(params), keyArgs] as const
}

export function getBoardsIdBoardBoardStarsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['boardStars']['get']>[0],
) {
  return {
    queryKey: computed(() => getBoardsIdBoardBoardStarsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .boardStars.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['boardStars']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['boardStars']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsIdBoardBoardStarsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBoardsIdBoardBoardStarsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .boardStars.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client
        .boards(toValue(params))
        .calendarKey.generate.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.boards>['calendarKey']['generate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.boards>['calendarKey']['generate']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.boards>['calendarKey']['generate']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['cards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/cards', toValue(params), keyArgs] as const
}

export function getBoardsIdBoardCardsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['cards']['get']>[0],
) {
  return {
    queryKey: computed(() => getBoardsIdBoardCardsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .cards.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['cards']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['cards']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsIdBoardCardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['cards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBoardsIdBoardCardsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .cards.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBoardsIdBoardCardsFilterQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['cards']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'boards',
    '/boards/{idBoard}/cards/{filter}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBoardsIdBoardCardsFilterQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['cards']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBoardsIdBoardCardsFilterQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .cards(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['cards']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsIdBoardCardsFilterQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBoardsIdBoardCardsFilterQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .cards(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBoardsIdBoardCardsIdCardQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['cards']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'boards',
    '/boards/{idBoard}/cards/{idCard}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBoardsIdBoardCardsIdCardQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['cards']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBoardsIdBoardCardsIdCardQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .cards(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['cards']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsIdBoardCardsIdCardQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBoardsIdBoardCardsIdCardQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .cards(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBoardsIdBoardChecklistsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['checklists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/checklists', toValue(params), keyArgs] as const
}

export function getBoardsIdBoardChecklistsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['checklists']['get']>[0],
) {
  return {
    queryKey: computed(() => getBoardsIdBoardChecklistsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .checklists.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsIdBoardChecklistsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBoardsIdBoardChecklistsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .checklists.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client.boards(toValue(params)).checklists.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client.boards(toValue(params)).closed.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['deltas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/deltas', toValue(params), keyArgs] as const
}

export function getBoardsIdBoardDeltasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['deltas']['get']>[0],
) {
  return {
    queryKey: computed(() => getBoardsIdBoardDeltasQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .deltas.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['deltas']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['deltas']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsIdBoardDeltasQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBoardsIdBoardDeltasQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .deltas.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client.boards(toValue(params)).desc.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client
        .boards(toValue(params))
        .emailKey.generate.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client.boards(toValue(params)).idOrganization.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client
        .boards(toValue(params))
        .labelNames.blue.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client
        .boards(toValue(params))
        .labelNames.green.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client
        .boards(toValue(params))
        .labelNames.orange.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client
        .boards(toValue(params))
        .labelNames.purple.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client.boards(toValue(params)).labelNames.red.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client
        .boards(toValue(params))
        .labelNames.yellow.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['labels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/labels', toValue(params), keyArgs] as const
}

export function getBoardsIdBoardLabelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['labels']['get']>[0],
) {
  return {
    queryKey: computed(() => getBoardsIdBoardLabelsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .labels.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsIdBoardLabelsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBoardsIdBoardLabelsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .labels.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client.boards(toValue(params)).labels.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['labels']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['labels']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'boards',
    '/boards/{idBoard}/labels/{idLabel}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBoardsIdBoardLabelsIdLabelQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['labels']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['labels']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBoardsIdBoardLabelsIdLabelQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .labels(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['labels']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['labels']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['labels']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsIdBoardLabelsIdLabelQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBoardsIdBoardLabelsIdLabelQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .labels(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBoardsIdBoardListsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/lists', toValue(params), keyArgs] as const
}

export function getBoardsIdBoardListsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['lists']['get']>[0],
) {
  return {
    queryKey: computed(() => getBoardsIdBoardListsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .lists.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsIdBoardListsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.boards>['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBoardsIdBoardListsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .lists.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client.boards(toValue(params)).lists.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['lists']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'boards',
    '/boards/{idBoard}/lists/{filter}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBoardsIdBoardListsFilterQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['lists']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBoardsIdBoardListsFilterQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .lists(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['lists']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsIdBoardListsFilterQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBoardsIdBoardListsFilterQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .lists(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client.boards(toValue(params)).markAsViewed.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/members', toValue(params), keyArgs] as const
}

export function getBoardsIdBoardMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getBoardsIdBoardMembersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .members.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsIdBoardMembersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBoardsIdBoardMembersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client.boards(toValue(params)).members.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['members']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'boards',
    '/boards/{idBoard}/members/{filter}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBoardsIdBoardMembersFilterQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['members']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBoardsIdBoardMembersFilterQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .members(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['members']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsIdBoardMembersFilterQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBoardsIdBoardMembersFilterQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .members(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['members']>[0]>,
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
      const { data, error } = await client
        .boards(toValue(params))
        .members(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['members']>[0]>,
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
      const { data, error } = await client
        .boards(toValue(params))
        .members(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.boards>['members']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['members']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['cards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'boards',
    '/boards/{idBoard}/members/{idMember}/cards',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBoardsIdBoardMembersIdMemberCardsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['members']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['cards']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getBoardsIdBoardMembersIdMemberCardsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .members(toValue(params2))
        .cards.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['members']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['cards']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['cards']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsIdBoardMembersIdMemberCardsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBoardsIdBoardMembersIdMemberCardsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .members(toValue(params2))
          .cards.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBoardsIdBoardMembersInvitedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['membersInvited']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/membersInvited', toValue(params), keyArgs] as const
}

export function getBoardsIdBoardMembersInvitedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['membersInvited']['get']>[0],
) {
  return {
    queryKey: computed(() => getBoardsIdBoardMembersInvitedQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .membersInvited.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['membersInvited']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['membersInvited']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsIdBoardMembersInvitedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBoardsIdBoardMembersInvitedQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .membersInvited.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBoardsIdBoardMembersInvitedFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['membersInvited']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['membersInvited']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'boards',
    '/boards/{idBoard}/membersInvited/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBoardsIdBoardMembersInvitedFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['membersInvited']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['membersInvited']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBoardsIdBoardMembersInvitedFieldQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .membersInvited(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['membersInvited']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.boards>['membersInvited']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.boards>['membersInvited']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsIdBoardMembersInvitedFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBoardsIdBoardMembersInvitedFieldQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .membersInvited(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBoardsIdBoardMembershipsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/memberships', toValue(params), keyArgs] as const
}

export function getBoardsIdBoardMembershipsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['memberships']['get']>[0],
) {
  return {
    queryKey: computed(() => getBoardsIdBoardMembershipsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .memberships.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['memberships']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['memberships']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsIdBoardMembershipsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBoardsIdBoardMembershipsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .memberships.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBoardsIdBoardMembershipsIdMembershipQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['memberships']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['memberships']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'boards',
    '/boards/{idBoard}/memberships/{idMembership}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBoardsIdBoardMembershipsIdMembershipQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['memberships']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['memberships']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getBoardsIdBoardMembershipsIdMembershipQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .memberships(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['memberships']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['memberships']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['memberships']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsIdBoardMembershipsIdMembershipQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBoardsIdBoardMembershipsIdMembershipQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .memberships(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['memberships']>[0]>,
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
      const { data, error } = await client
        .boards(toValue(params))
        .memberships(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['memberships']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.boards>['memberships']>['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['myPrefs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/myPrefs', toValue(params), keyArgs] as const
}

export function getBoardsIdBoardMyPrefsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['myPrefs']['get']>[0],
) {
  return {
    queryKey: computed(() => getBoardsIdBoardMyPrefsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .myPrefs.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsIdBoardMyPrefsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBoardsIdBoardMyPrefsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .myPrefs.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client
        .boards(toValue(params))
        .myPrefs.emailPosition.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']>
            >,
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client
        .boards(toValue(params))
        .myPrefs.idEmailList.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>[0]
            options: Parameters<
              ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client
        .boards(toValue(params))
        .myPrefs.showListGuide.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.boards>['myPrefs']['showListGuide']['put']>
            >,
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client
        .boards(toValue(params))
        .myPrefs.showSidebar.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>[0]
            options: Parameters<
              ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
        .boards(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
        .boards(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
        .boards(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client.boards(toValue(params)).name.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['organization']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{idBoard}/organization', toValue(params), keyArgs] as const
}

export function getBoardsIdBoardOrganizationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: Parameters<ReturnType<typeof client.boards>['organization']['get']>[0],
) {
  return {
    queryKey: computed(() => getBoardsIdBoardOrganizationQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .organization.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['organization']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['organization']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsIdBoardOrganizationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBoardsIdBoardOrganizationQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .organization.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBoardsIdBoardOrganizationFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['organization']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['organization']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'boards',
    '/boards/{idBoard}/organization/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBoardsIdBoardOrganizationFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['organization']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.boards>['organization']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBoardsIdBoardOrganizationFieldQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .organization(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['organization']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.boards>['organization']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.boards>['organization']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsIdBoardOrganizationFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBoardsIdBoardOrganizationFieldQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .organization(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client.boards(toValue(params)).powerUps.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['powerUps']>[0]>,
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
      const { data, error } = await client
        .boards(toValue(params))
        .powerUps(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['powerUps']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['powerUps']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.boards>['powerUps']>['delete']>[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.boards>['powerUps']>['delete']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client
        .boards(toValue(params))
        .prefs.background.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
        .boards(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client
        .boards(toValue(params))
        .prefs.cardAging.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client
        .boards(toValue(params))
        .prefs.cardCovers.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client.boards(toValue(params)).prefs.comments.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client
        .boards(toValue(params))
        .prefs.invitations.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client
        .boards(toValue(params))
        .prefs.permissionLevel.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.boards>['prefs']['permissionLevel']['put']>
            >,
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client.boards(toValue(params)).prefs.selfJoin.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client.boards(toValue(params)).prefs.voting.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client.boards(toValue(params)).subscribed.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.boards>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'boards',
    '/boards/{idBoard}/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBoardsIdBoardFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.boards>>['get']>[0],
) {
  return {
    queryKey: computed(() => getBoardsIdBoardFieldQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsIdBoardFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBoardsIdBoardFieldQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.cards.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.cards.post>[0]
            options: Parameters<typeof client.cards.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: Parameters<ReturnType<typeof client.cards>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}', toValue(params), keyArgs] as const
}

export function getCardsIdCardQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: Parameters<ReturnType<typeof client.cards>['get']>[0],
) {
  return {
    queryKey: computed(() => getCardsIdCardQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cards(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCardsIdCard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCardsIdCardQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCardsIdCardQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cards(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCardsIdCardMutationKey() {
  return ['cards', '/cards/{idCard}', 'PUT'] as const
}

export function getPutCardsIdCardMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
      const { data, error } = await client.cards(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCardsIdCard<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
      const { data, error } = await client.cards(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCardsIdCard<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: Parameters<ReturnType<typeof client.cards>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}/actions', toValue(params), keyArgs] as const
}

export function getCardsIdCardActionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: Parameters<ReturnType<typeof client.cards>['actions']['get']>[0],
) {
  return {
    queryKey: computed(() => getCardsIdCardActionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cards(toValue(params))
        .actions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCardsIdCardActionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCardsIdCardActionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cards(toValue(params))
          .actions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
      const { data, error } = await client
        .cards(toValue(params))
        .actions.comments.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['actions']>[0]>,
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
        .cards(toValue(params))
        .actions(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['actions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['actions']>[0]>,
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
        .cards(toValue(params))
        .actions(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['actions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: Parameters<ReturnType<typeof client.cards>['attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}/attachments', toValue(params), keyArgs] as const
}

export function getCardsIdCardAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: Parameters<ReturnType<typeof client.cards>['attachments']['get']>[0],
) {
  return {
    queryKey: computed(() => getCardsIdCardAttachmentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cards(toValue(params))
        .attachments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCardsIdCardAttachmentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCardsIdCardAttachmentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cards(toValue(params))
          .attachments.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
      const { data, error } = await client.cards(toValue(params)).attachments.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['attachments']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'cards',
    '/cards/{idCard}/attachments/{idAttachment}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCardsIdCardAttachmentsIdAttachmentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['attachments']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCardsIdCardAttachmentsIdAttachmentQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cards(toValue(params))
        .attachments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['attachments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCardsIdCardAttachmentsIdAttachmentQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCardsIdCardAttachmentsIdAttachmentQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cards(toValue(params))
          .attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['attachments']>[0]>,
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
      const { data, error } = await client
        .cards(toValue(params))
        .attachments(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: Parameters<ReturnType<typeof client.cards>['board']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}/board', toValue(params), keyArgs] as const
}

export function getCardsIdCardBoardQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: Parameters<ReturnType<typeof client.cards>['board']['get']>[0],
) {
  return {
    queryKey: computed(() => getCardsIdCardBoardQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cards(toValue(params))
        .board.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['board']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['board']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCardsIdCardBoardQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['board']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCardsIdCardBoardQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cards(toValue(params))
          .board.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCardsIdCardBoardFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['board']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.cards>['board']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'cards',
    '/cards/{idCard}/board/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCardsIdCardBoardFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['board']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.cards>['board']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCardsIdCardBoardFieldQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cards(toValue(params))
        .board(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['board']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['board']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['board']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCardsIdCardBoardFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCardsIdCardBoardFieldQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cards(toValue(params))
          .board(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCardsIdCardCheckItemStatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: Parameters<ReturnType<typeof client.cards>['checkItemStates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}/checkItemStates', toValue(params), keyArgs] as const
}

export function getCardsIdCardCheckItemStatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: Parameters<ReturnType<typeof client.cards>['checkItemStates']['get']>[0],
) {
  return {
    queryKey: computed(() => getCardsIdCardCheckItemStatesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cards(toValue(params))
        .checkItemStates.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['checkItemStates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['checkItemStates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCardsIdCardCheckItemStatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCardsIdCardCheckItemStatesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cards(toValue(params))
          .checkItemStates.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['checklist']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0]
  >,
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
        .cards(toValue(params))
        .checklist(toValue(params2))
        .checkItem(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['checklist']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
              >['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['checklist']>[0]>,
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
        .cards(toValue(params))
        .checklist(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['checklist']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['checklist']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0]
  >,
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
        .cards(toValue(params))
        .checklist(toValue(params2))
        .checkItem(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['checklist']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['checklist']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0]
  >,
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
        .cards(toValue(params))
        .checklist(toValue(params2))
        .checkItem(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['checklist']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['checklist']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0]
  >,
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
        .cards(toValue(params))
        .checklist(toValue(params2))
        .checkItem(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['checklist']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['checklist']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0]
  >,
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
        .cards(toValue(params))
        .checklist(toValue(params2))
        .checkItem(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['checklist']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['checklist']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0]
  >,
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
        .cards(toValue(params))
        .checklist(toValue(params2))
        .checkItem(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['checklist']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: Parameters<ReturnType<typeof client.cards>['checklists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}/checklists', toValue(params), keyArgs] as const
}

export function getCardsIdCardChecklistsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: Parameters<ReturnType<typeof client.cards>['checklists']['get']>[0],
) {
  return {
    queryKey: computed(() => getCardsIdCardChecklistsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cards(toValue(params))
        .checklists.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCardsIdCardChecklistsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCardsIdCardChecklistsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cards(toValue(params))
          .checklists.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
      const { data, error } = await client.cards(toValue(params)).checklists.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['checklists']>[0]>,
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
      const { data, error } = await client
        .cards(toValue(params))
        .checklists(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['checklists']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
      const { data, error } = await client.cards(toValue(params)).closed.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
      const { data, error } = await client.cards(toValue(params)).desc.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
      const { data, error } = await client.cards(toValue(params)).due.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
      const { data, error } = await client
        .cards(toValue(params))
        .idAttachmentCover.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
      const { data, error } = await client.cards(toValue(params)).idBoard.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
      const { data, error } = await client.cards(toValue(params)).idLabels.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['idLabels']>[0]>,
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
      const { data, error } = await client
        .cards(toValue(params))
        .idLabels(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['idLabels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
      const { data, error } = await client.cards(toValue(params)).idList.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
      const { data, error } = await client.cards(toValue(params)).idMembers.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
      const { data, error } = await client.cards(toValue(params)).idMembers.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['idMembers']>[0]>,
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
      const { data, error } = await client
        .cards(toValue(params))
        .idMembers(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['idMembers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
      const { data, error } = await client.cards(toValue(params)).labels.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
      const { data, error } = await client.cards(toValue(params)).labels.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['labels']>[0]>,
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
      const { data, error } = await client
        .cards(toValue(params))
        .labels(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['labels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: Parameters<ReturnType<typeof client.cards>['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}/list', toValue(params), keyArgs] as const
}

export function getCardsIdCardListQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: Parameters<ReturnType<typeof client.cards>['list']['get']>[0],
) {
  return {
    queryKey: computed(() => getCardsIdCardListQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cards(toValue(params))
        .list.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCardsIdCardListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCardsIdCardListQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cards(toValue(params))
          .list.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCardsIdCardListFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['list']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.cards>['list']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'cards',
    '/cards/{idCard}/list/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCardsIdCardListFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['list']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.cards>['list']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCardsIdCardListFieldQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cards(toValue(params))
        .list(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['list']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['list']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['list']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCardsIdCardListFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCardsIdCardListFieldQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cards(toValue(params))
          .list(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
        .cards(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: Parameters<ReturnType<typeof client.cards>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}/members', toValue(params), keyArgs] as const
}

export function getCardsIdCardMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: Parameters<ReturnType<typeof client.cards>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getCardsIdCardMembersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cards(toValue(params))
        .members.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCardsIdCardMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cards>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCardsIdCardMembersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cards(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCardsIdCardMembersVotedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: Parameters<ReturnType<typeof client.cards>['membersVoted']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}/membersVoted', toValue(params), keyArgs] as const
}

export function getCardsIdCardMembersVotedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: Parameters<ReturnType<typeof client.cards>['membersVoted']['get']>[0],
) {
  return {
    queryKey: computed(() => getCardsIdCardMembersVotedQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cards(toValue(params))
        .membersVoted.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCardsIdCardMembersVotedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCardsIdCardMembersVotedQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cards(toValue(params))
          .membersVoted.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
      const { data, error } = await client.cards(toValue(params)).membersVoted.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['membersVoted']>[0]>,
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
      const { data, error } = await client
        .cards(toValue(params))
        .membersVoted(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['membersVoted']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
      const { data, error } = await client.cards(toValue(params)).name.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
      const { data, error } = await client.cards(toValue(params)).pos.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: Parameters<ReturnType<typeof client.cards>['stickers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}/stickers', toValue(params), keyArgs] as const
}

export function getCardsIdCardStickersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: Parameters<ReturnType<typeof client.cards>['stickers']['get']>[0],
) {
  return {
    queryKey: computed(() => getCardsIdCardStickersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cards(toValue(params))
        .stickers.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCardsIdCardStickersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCardsIdCardStickersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cards(toValue(params))
          .stickers.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
      const { data, error } = await client.cards(toValue(params)).stickers.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['stickers']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'cards',
    '/cards/{idCard}/stickers/{idSticker}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCardsIdCardStickersIdStickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['stickers']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCardsIdCardStickersIdStickerQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cards(toValue(params))
        .stickers(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['stickers']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCardsIdCardStickersIdStickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCardsIdCardStickersIdStickerQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cards(toValue(params))
          .stickers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['stickers']>[0]>,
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
      const { data, error } = await client
        .cards(toValue(params))
        .stickers(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['stickers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['stickers']>[0]>,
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
      const { data, error } = await client
        .cards(toValue(params))
        .stickers(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>['stickers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
      const { data, error } = await client.cards(toValue(params)).subscribed.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.cards>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{idCard}/{field}', toValue(params), toValue(params2), keyArgs] as const
}

export function getCardsIdCardFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.cards>>['get']>[0],
) {
  return {
    queryKey: computed(() => getCardsIdCardFieldQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cards(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.cards>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCardsIdCardFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCardsIdCardFieldQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cards(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.checklists.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.checklists.post>[0]
            options: Parameters<typeof client.checklists.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  options: Parameters<ReturnType<typeof client.checklists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['checklists', '/checklists/{idChecklist}', toValue(params), keyArgs] as const
}

export function getChecklistsIdChecklistQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  options: Parameters<ReturnType<typeof client.checklists>['get']>[0],
) {
  return {
    queryKey: computed(() => getChecklistsIdChecklistQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .checklists(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChecklistsIdChecklist<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChecklistsIdChecklistQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getChecklistsIdChecklistQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .checklists(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>) {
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
      const { data, error } = await client.checklists(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChecklistsIdChecklist<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checklists>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>) {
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
      const { data, error } = await client.checklists(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  options: Parameters<ReturnType<typeof client.checklists>['board']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['checklists', '/checklists/{idChecklist}/board', toValue(params), keyArgs] as const
}

export function getChecklistsIdChecklistBoardQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  options: Parameters<ReturnType<typeof client.checklists>['board']['get']>[0],
) {
  return {
    queryKey: computed(() => getChecklistsIdChecklistBoardQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .checklists(toValue(params))
        .board.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.checklists>['board']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.checklists>['board']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChecklistsIdChecklistBoardQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getChecklistsIdChecklistBoardQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .checklists(toValue(params))
          .board.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChecklistsIdChecklistBoardFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.checklists>['board']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.checklists>['board']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'checklists',
    '/checklists/{idChecklist}/board/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getChecklistsIdChecklistBoardFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.checklists>['board']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.checklists>['board']>['get']>[0],
) {
  return {
    queryKey: computed(() => getChecklistsIdChecklistBoardFieldQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .checklists(toValue(params))
        .board(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.checklists>['board']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['board']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['board']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChecklistsIdChecklistBoardFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getChecklistsIdChecklistBoardFieldQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .checklists(toValue(params))
          .board(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChecklistsIdChecklistCardsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  options: Parameters<ReturnType<typeof client.checklists>['cards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['checklists', '/checklists/{idChecklist}/cards', toValue(params), keyArgs] as const
}

export function getChecklistsIdChecklistCardsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  options: Parameters<ReturnType<typeof client.checklists>['cards']['get']>[0],
) {
  return {
    queryKey: computed(() => getChecklistsIdChecklistCardsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .checklists(toValue(params))
        .cards.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.checklists>['cards']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.checklists>['cards']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChecklistsIdChecklistCardsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getChecklistsIdChecklistCardsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .checklists(toValue(params))
          .cards.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChecklistsIdChecklistCardsFilterQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.checklists>['cards']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.checklists>['cards']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'checklists',
    '/checklists/{idChecklist}/cards/{filter}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getChecklistsIdChecklistCardsFilterQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.checklists>['cards']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.checklists>['cards']>['get']>[0],
) {
  return {
    queryKey: computed(() => getChecklistsIdChecklistCardsFilterQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .checklists(toValue(params))
        .cards(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.checklists>['cards']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['cards']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['cards']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChecklistsIdChecklistCardsFilterQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getChecklistsIdChecklistCardsFilterQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .checklists(toValue(params))
          .cards(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChecklistsIdChecklistCheckItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  options: Parameters<ReturnType<typeof client.checklists>['checkItems']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['checklists', '/checklists/{idChecklist}/checkItems', toValue(params), keyArgs] as const
}

export function getChecklistsIdChecklistCheckItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  options: Parameters<ReturnType<typeof client.checklists>['checkItems']['get']>[0],
) {
  return {
    queryKey: computed(() => getChecklistsIdChecklistCheckItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .checklists(toValue(params))
        .checkItems.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChecklistsIdChecklistCheckItemsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getChecklistsIdChecklistCheckItemsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .checklists(toValue(params))
          .checkItems.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>) {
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
      const { data, error } = await client
        .checklists(toValue(params))
        .checkItems.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.checklists>['checkItems']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'checklists',
    '/checklists/{idChecklist}/checkItems/{idCheckItem}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getChecklistsIdChecklistCheckItemsIdCheckItemQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.checklists>['checkItems']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getChecklistsIdChecklistCheckItemsIdCheckItemQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .checklists(toValue(params))
        .checkItems(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.checklists>['checkItems']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getChecklistsIdChecklistCheckItemsIdCheckItemQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getChecklistsIdChecklistCheckItemsIdCheckItemQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .checklists(toValue(params))
          .checkItems(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.checklists>['checkItems']>[0]>,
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
        .checklists(toValue(params))
        .checkItems(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.checklists>['checkItems']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>) {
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
      const { data, error } = await client.checklists(toValue(params)).idCard.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>) {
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
      const { data, error } = await client.checklists(toValue(params)).name.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>) {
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
      const { data, error } = await client.checklists(toValue(params)).pos.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.checklists>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.checklists>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'checklists',
    '/checklists/{idChecklist}/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getChecklistsIdChecklistFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.checklists>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.checklists>>['get']>[0],
) {
  return {
    queryKey: computed(() => getChecklistsIdChecklistFieldQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .checklists(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.checklists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.checklists>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChecklistsIdChecklistFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getChecklistsIdChecklistFieldQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .checklists(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.labels.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.labels.post>[0]
            options: Parameters<typeof client.labels.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.labels>[0]>,
  options: Parameters<ReturnType<typeof client.labels>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['labels', '/labels/{idLabel}', toValue(params), keyArgs] as const
}

export function getLabelsIdLabelQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.labels>[0]>,
  options: Parameters<ReturnType<typeof client.labels>['get']>[0],
) {
  return {
    queryKey: computed(() => getLabelsIdLabelQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .labels(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLabelsIdLabel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.labels>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLabelsIdLabelQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.labels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLabelsIdLabelQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .labels(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutLabelsIdLabelMutationKey() {
  return ['labels', '/labels/{idLabel}', 'PUT'] as const
}

export function getPutLabelsIdLabelMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.labels>[0]>) {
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
      const { data, error } = await client.labels(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLabelsIdLabel<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.labels>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.labels>[0]>) {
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
      const { data, error } = await client.labels(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLabelsIdLabel<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.labels>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.labels>[0]>,
  options: Parameters<ReturnType<typeof client.labels>['board']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['labels', '/labels/{idLabel}/board', toValue(params), keyArgs] as const
}

export function getLabelsIdLabelBoardQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.labels>[0]>,
  options: Parameters<ReturnType<typeof client.labels>['board']['get']>[0],
) {
  return {
    queryKey: computed(() => getLabelsIdLabelBoardQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .labels(toValue(params))
        .board.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.labels>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.labels>['board']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.labels>['board']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLabelsIdLabelBoardQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.labels>['board']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLabelsIdLabelBoardQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .labels(toValue(params))
          .board.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLabelsIdLabelBoardFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.labels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.labels>['board']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.labels>['board']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'labels',
    '/labels/{idLabel}/board/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getLabelsIdLabelBoardFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.labels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.labels>['board']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.labels>['board']>['get']>[0],
) {
  return {
    queryKey: computed(() => getLabelsIdLabelBoardFieldQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .labels(toValue(params))
        .board(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.labels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.labels>['board']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels>['board']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels>['board']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLabelsIdLabelBoardFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLabelsIdLabelBoardFieldQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .labels(toValue(params))
          .board(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.labels>[0]>) {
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
      const { data, error } = await client.labels(toValue(params)).color.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.labels>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.labels>[0]>) {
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
      const { data, error } = await client.labels(toValue(params)).name.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.labels>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.lists.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.lists.post>[0]
            options: Parameters<typeof client.lists.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options: Parameters<ReturnType<typeof client.lists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lists', '/lists/{idList}', toValue(params), keyArgs] as const
}

export function getListsIdListQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options: Parameters<ReturnType<typeof client.lists>['get']>[0],
) {
  return {
    queryKey: computed(() => getListsIdListQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lists(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListsIdList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListsIdListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListsIdListQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lists(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutListsIdListMutationKey() {
  return ['lists', '/lists/{idList}', 'PUT'] as const
}

export function getPutListsIdListMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>) {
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
      const { data, error } = await client.lists(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutListsIdList<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options: Parameters<ReturnType<typeof client.lists>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lists', '/lists/{idList}/actions', toValue(params), keyArgs] as const
}

export function getListsIdListActionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options: Parameters<ReturnType<typeof client.lists>['actions']['get']>[0],
) {
  return {
    queryKey: computed(() => getListsIdListActionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lists(toValue(params))
        .actions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['actions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['actions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListsIdListActionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.lists>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListsIdListActionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lists(toValue(params))
          .actions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>) {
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
      const { data, error } = await client
        .lists(toValue(params))
        .archiveAllCards.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options: Parameters<ReturnType<typeof client.lists>['board']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lists', '/lists/{idList}/board', toValue(params), keyArgs] as const
}

export function getListsIdListBoardQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options: Parameters<ReturnType<typeof client.lists>['board']['get']>[0],
) {
  return {
    queryKey: computed(() => getListsIdListBoardQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lists(toValue(params))
        .board.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['board']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['board']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListsIdListBoardQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.lists>['board']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListsIdListBoardQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lists(toValue(params))
          .board.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListsIdListBoardFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['board']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.lists>['board']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'lists',
    '/lists/{idList}/board/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getListsIdListBoardFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['board']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.lists>['board']>['get']>[0],
) {
  return {
    queryKey: computed(() => getListsIdListBoardFieldQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lists(toValue(params))
        .board(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['board']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['board']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['board']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListsIdListBoardFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getListsIdListBoardFieldQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lists(toValue(params))
          .board(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListsIdListCardsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options: Parameters<ReturnType<typeof client.lists>['cards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lists', '/lists/{idList}/cards', toValue(params), keyArgs] as const
}

export function getListsIdListCardsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options: Parameters<ReturnType<typeof client.lists>['cards']['get']>[0],
) {
  return {
    queryKey: computed(() => getListsIdListCardsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lists(toValue(params))
        .cards.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListsIdListCardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.lists>['cards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListsIdListCardsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lists(toValue(params))
          .cards.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>) {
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
      const { data, error } = await client.lists(toValue(params)).cards.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['cards']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.lists>['cards']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'lists',
    '/lists/{idList}/cards/{filter}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getListsIdListCardsFilterQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['cards']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.lists>['cards']>['get']>[0],
) {
  return {
    queryKey: computed(() => getListsIdListCardsFilterQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lists(toValue(params))
        .cards(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['cards']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['cards']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['cards']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListsIdListCardsFilterQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getListsIdListCardsFilterQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lists(toValue(params))
          .cards(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>) {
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
      const { data, error } = await client.lists(toValue(params)).closed.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>) {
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
      const { data, error } = await client.lists(toValue(params)).idBoard.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>) {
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
      const { data, error } = await client.lists(toValue(params)).moveAllCards.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>) {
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
      const { data, error } = await client.lists(toValue(params)).name.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>) {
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
      const { data, error } = await client.lists(toValue(params)).pos.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>) {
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
      const { data, error } = await client.lists(toValue(params)).subscribed.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.lists>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lists', '/lists/{idList}/{field}', toValue(params), toValue(params2), keyArgs] as const
}

export function getListsIdListFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.lists>>['get']>[0],
) {
  return {
    queryKey: computed(() => getListsIdListFieldQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lists(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListsIdListFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getListsIdListFieldQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lists(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMembersIdMemberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}', toValue(params), keyArgs] as const
}

export function getMembersIdMemberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['get']>[0],
) {
  return {
    queryKey: computed(() => getMembersIdMemberQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMembersIdMember<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.members>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.members>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMembersIdMemberQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutMembersIdMemberMutationKey() {
  return ['members', '/members/{idMember}', 'PUT'] as const
}

export function getPutMembersIdMemberMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.members>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>) {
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
      const { data, error } = await client.members(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMembersIdMember<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.members>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/actions', toValue(params), keyArgs] as const
}

export function getMembersIdMemberActionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['actions']['get']>[0],
) {
  return {
    queryKey: computed(() => getMembersIdMemberActionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .actions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['actions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['actions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberActionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMembersIdMemberActionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .actions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>) {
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
      const { data, error } = await client.members(toValue(params)).avatar.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>) {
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
      const { data, error } = await client.members(toValue(params)).avatarSource.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>) {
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
      const { data, error } = await client.members(toValue(params)).bio.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/boardBackgrounds', toValue(params), keyArgs] as const
}

export function getMembersIdMemberBoardBackgroundsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['get']>[0],
) {
  return {
    queryKey: computed(() => getMembersIdMemberBoardBackgroundsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .boardBackgrounds.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberBoardBackgroundsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMembersIdMemberBoardBackgroundsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .boardBackgrounds.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>) {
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
      const { data, error } = await client
        .members(toValue(params))
        .boardBackgrounds.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{idMember}/boardBackgrounds/{idBoardBackground}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMembersIdMemberBoardBackgroundsIdBoardBackgroundQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMembersIdMemberBoardBackgroundsIdBoardBackgroundQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .boardBackgrounds(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberBoardBackgroundsIdBoardBackgroundQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMembersIdMemberBoardBackgroundsIdBoardBackgroundQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .boardBackgrounds(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0]>,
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
        .members(toValue(params))
        .boardBackgrounds(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0]>,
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
        .members(toValue(params))
        .boardBackgrounds(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['boardStars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/boardStars', toValue(params), keyArgs] as const
}

export function getMembersIdMemberBoardStarsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['boardStars']['get']>[0],
) {
  return {
    queryKey: computed(() => getMembersIdMemberBoardStarsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .boardStars.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberBoardStarsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMembersIdMemberBoardStarsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .boardStars.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>) {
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
      const { data, error } = await client.members(toValue(params)).boardStars.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['boardStars']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{idMember}/boardStars/{idBoardStar}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMembersIdMemberBoardStarsIdBoardStarQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['boardStars']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMembersIdMemberBoardStarsIdBoardStarQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .boardStars(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['boardStars']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberBoardStarsIdBoardStarQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMembersIdMemberBoardStarsIdBoardStarQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .boardStars(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['boardStars']>[0]>,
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
      const { data, error } = await client
        .members(toValue(params))
        .boardStars(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['boardStars']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.members>['boardStars']>['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['boardStars']>[0]>,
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
      const { data, error } = await client
        .members(toValue(params))
        .boardStars(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['boardStars']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['boardStars']>[0]>,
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
        .members(toValue(params))
        .boardStars(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['boardStars']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['boardStars']>[0]>,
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
        .members(toValue(params))
        .boardStars(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['boardStars']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['boards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/boards', toValue(params), keyArgs] as const
}

export function getMembersIdMemberBoardsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['boards']['get']>[0],
) {
  return {
    queryKey: computed(() => getMembersIdMemberBoardsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .boards.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['boards']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['boards']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberBoardsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMembersIdMemberBoardsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .boards.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMembersIdMemberBoardsFilterQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['boards']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.members>['boards']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{idMember}/boards/{filter}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMembersIdMemberBoardsFilterQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['boards']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.members>['boards']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMembersIdMemberBoardsFilterQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .boards(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['boards']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boards']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boards']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberBoardsFilterQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMembersIdMemberBoardsFilterQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .boards(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMembersIdMemberBoardsInvitedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['boardsInvited']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/boardsInvited', toValue(params), keyArgs] as const
}

export function getMembersIdMemberBoardsInvitedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['boardsInvited']['get']>[0],
) {
  return {
    queryKey: computed(() => getMembersIdMemberBoardsInvitedQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .boardsInvited.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['boardsInvited']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['boardsInvited']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberBoardsInvitedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMembersIdMemberBoardsInvitedQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .boardsInvited.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMembersIdMemberBoardsInvitedFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['boardsInvited']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.members>['boardsInvited']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{idMember}/boardsInvited/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMembersIdMemberBoardsInvitedFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['boardsInvited']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.members>['boardsInvited']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMembersIdMemberBoardsInvitedFieldQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .boardsInvited(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['boardsInvited']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.members>['boardsInvited']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.members>['boardsInvited']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberBoardsInvitedFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMembersIdMemberBoardsInvitedFieldQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .boardsInvited(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMembersIdMemberCardsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['cards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/cards', toValue(params), keyArgs] as const
}

export function getMembersIdMemberCardsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['cards']['get']>[0],
) {
  return {
    queryKey: computed(() => getMembersIdMemberCardsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .cards.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['cards']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['cards']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberCardsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMembersIdMemberCardsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .cards.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMembersIdMemberCardsFilterQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['cards']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.members>['cards']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{idMember}/cards/{filter}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMembersIdMemberCardsFilterQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['cards']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.members>['cards']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMembersIdMemberCardsFilterQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .cards(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['cards']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['cards']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['cards']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberCardsFilterQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMembersIdMemberCardsFilterQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .cards(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMembersIdMemberCustomBoardBackgroundsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{idMember}/customBoardBackgrounds',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMembersIdMemberCustomBoardBackgroundsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>[0],
) {
  return {
    queryKey: computed(() => getMembersIdMemberCustomBoardBackgroundsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .customBoardBackgrounds.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberCustomBoardBackgroundsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMembersIdMemberCustomBoardBackgroundsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .customBoardBackgrounds.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>) {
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
        .members(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['post']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{idMember}/customBoardBackgrounds/{idBoardBackground}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .customBoardBackgrounds(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .customBoardBackgrounds(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0]
  >,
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
        .members(toValue(params))
        .customBoardBackgrounds(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0]
  >,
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
        .members(toValue(params))
        .customBoardBackgrounds(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['customEmoji']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/customEmoji', toValue(params), keyArgs] as const
}

export function getMembersIdMemberCustomEmojiQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['customEmoji']['get']>[0],
) {
  return {
    queryKey: computed(() => getMembersIdMemberCustomEmojiQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .customEmoji.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberCustomEmojiQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMembersIdMemberCustomEmojiQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .customEmoji.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>) {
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
      const { data, error } = await client.members(toValue(params)).customEmoji.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['customEmoji']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{idMember}/customEmoji/{idCustomEmoji}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMembersIdMemberCustomEmojiIdCustomEmojiQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['customEmoji']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMembersIdMemberCustomEmojiIdCustomEmojiQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .customEmoji(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['customEmoji']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberCustomEmojiIdCustomEmojiQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMembersIdMemberCustomEmojiIdCustomEmojiQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .customEmoji(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMembersIdMemberCustomStickersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['customStickers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/customStickers', toValue(params), keyArgs] as const
}

export function getMembersIdMemberCustomStickersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['customStickers']['get']>[0],
) {
  return {
    queryKey: computed(() => getMembersIdMemberCustomStickersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .customStickers.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberCustomStickersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMembersIdMemberCustomStickersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .customStickers.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>) {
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
      const { data, error } = await client
        .members(toValue(params))
        .customStickers.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['customStickers']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{idMember}/customStickers/{idCustomSticker}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMembersIdMemberCustomStickersIdCustomStickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['customStickers']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMembersIdMemberCustomStickersIdCustomStickerQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .customStickers(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['customStickers']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberCustomStickersIdCustomStickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMembersIdMemberCustomStickersIdCustomStickerQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .customStickers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['customStickers']>[0]>,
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
        .members(toValue(params))
        .customStickers(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['customStickers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['deltas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/deltas', toValue(params), keyArgs] as const
}

export function getMembersIdMemberDeltasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['deltas']['get']>[0],
) {
  return {
    queryKey: computed(() => getMembersIdMemberDeltasQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .deltas.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['deltas']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['deltas']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberDeltasQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMembersIdMemberDeltasQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .deltas.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>) {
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
      const { data, error } = await client.members(toValue(params)).fullName.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>) {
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
      const { data, error } = await client.members(toValue(params)).initials.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['notifications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/notifications', toValue(params), keyArgs] as const
}

export function getMembersIdMemberNotificationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['notifications']['get']>[0],
) {
  return {
    queryKey: computed(() => getMembersIdMemberNotificationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .notifications.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['notifications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['notifications']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberNotificationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMembersIdMemberNotificationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .notifications.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMembersIdMemberNotificationsFilterQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['notifications']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.members>['notifications']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{idMember}/notifications/{filter}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMembersIdMemberNotificationsFilterQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['notifications']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.members>['notifications']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMembersIdMemberNotificationsFilterQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .notifications(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['notifications']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.members>['notifications']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.members>['notifications']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberNotificationsFilterQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMembersIdMemberNotificationsFilterQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .notifications(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>) {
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
        .members(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['organizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/organizations', toValue(params), keyArgs] as const
}

export function getMembersIdMemberOrganizationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['organizations']['get']>[0],
) {
  return {
    queryKey: computed(() => getMembersIdMemberOrganizationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .organizations.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['organizations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['organizations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberOrganizationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMembersIdMemberOrganizationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .organizations.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMembersIdMemberOrganizationsFilterQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['organizations']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.members>['organizations']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{idMember}/organizations/{filter}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMembersIdMemberOrganizationsFilterQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['organizations']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.members>['organizations']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMembersIdMemberOrganizationsFilterQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .organizations(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['organizations']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.members>['organizations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.members>['organizations']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberOrganizationsFilterQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMembersIdMemberOrganizationsFilterQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .organizations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMembersIdMemberOrganizationsInvitedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['organizationsInvited']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/organizationsInvited', toValue(params), keyArgs] as const
}

export function getMembersIdMemberOrganizationsInvitedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['organizationsInvited']['get']>[0],
) {
  return {
    queryKey: computed(() => getMembersIdMemberOrganizationsInvitedQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .organizationsInvited.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['organizationsInvited']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['organizationsInvited']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberOrganizationsInvitedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMembersIdMemberOrganizationsInvitedQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .organizationsInvited.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMembersIdMemberOrganizationsInvitedFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.members>['organizationsInvited']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.members>['organizationsInvited']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{idMember}/organizationsInvited/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMembersIdMemberOrganizationsInvitedFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.members>['organizationsInvited']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.members>['organizationsInvited']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMembersIdMemberOrganizationsInvitedFieldQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .organizationsInvited(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.members>['organizationsInvited']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.members>['organizationsInvited']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.members>['organizationsInvited']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberOrganizationsInvitedFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMembersIdMemberOrganizationsInvitedFieldQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .organizationsInvited(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>) {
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
      const { data, error } = await client
        .members(toValue(params))
        .prefs.colorBlind.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>) {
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
      const { data, error } = await client.members(toValue(params)).prefs.locale.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>) {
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
        .members(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.members>['prefs']['minutesBetweenSummaries']['put']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['savedSearches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/savedSearches', toValue(params), keyArgs] as const
}

export function getMembersIdMemberSavedSearchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['savedSearches']['get']>[0],
) {
  return {
    queryKey: computed(() => getMembersIdMemberSavedSearchesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .savedSearches.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberSavedSearchesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMembersIdMemberSavedSearchesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .savedSearches.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>) {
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
      const { data, error } = await client
        .members(toValue(params))
        .savedSearches.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['savedSearches']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{idMember}/savedSearches/{idSavedSearch}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMembersIdMemberSavedSearchesIdSavedSearchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['savedSearches']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMembersIdMemberSavedSearchesIdSavedSearchQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .savedSearches(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['savedSearches']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberSavedSearchesIdSavedSearchQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMembersIdMemberSavedSearchesIdSavedSearchQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .savedSearches(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['savedSearches']>[0]>,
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
      const { data, error } = await client
        .members(toValue(params))
        .savedSearches(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['savedSearches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['savedSearches']>[0]>,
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
        .members(toValue(params))
        .savedSearches(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['savedSearches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['savedSearches']>[0]>,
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
        .members(toValue(params))
        .savedSearches(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['savedSearches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['savedSearches']>[0]>,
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
        .members(toValue(params))
        .savedSearches(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['savedSearches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.members>['savedSearches']>['pos']['put']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['savedSearches']>[0]>,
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
        .members(toValue(params))
        .savedSearches(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>['savedSearches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{idMember}/tokens', toValue(params), keyArgs] as const
}

export function getMembersIdMemberTokensQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: Parameters<ReturnType<typeof client.members>['tokens']['get']>[0],
) {
  return {
    queryKey: computed(() => getMembersIdMemberTokensQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))
        .tokens.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['tokens']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.members>['tokens']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberTokensQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMembersIdMemberTokensQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))
          .tokens.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>) {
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
      const { data, error } = await client.members(toValue(params)).username.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.members>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{idMember}/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMembersIdMemberFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.members>>['get']>[0],
) {
  return {
    queryKey: computed(() => getMembersIdMemberFieldQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .members(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.members>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.members>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMembersIdMemberFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMembersIdMemberFieldQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .members(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: Parameters<ReturnType<typeof client.notifications>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{idNotification}', toValue(params), keyArgs] as const
}

export function getNotificationsIdNotificationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: Parameters<ReturnType<typeof client.notifications>['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationsIdNotificationQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notifications(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsIdNotificationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNotificationsIdNotificationQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notifications(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>) {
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
      const { data, error } = await client.notifications(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: Parameters<ReturnType<typeof client.notifications>['board']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'notifications',
    '/notifications/{idNotification}/board',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNotificationsIdNotificationBoardQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: Parameters<ReturnType<typeof client.notifications>['board']['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationsIdNotificationBoardQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notifications(toValue(params))
        .board.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['board']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['board']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsIdNotificationBoardQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNotificationsIdNotificationBoardQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notifications(toValue(params))
          .board.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationBoardFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications>['board']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.notifications>['board']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'notifications',
    '/notifications/{idNotification}/board/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNotificationsIdNotificationBoardFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications>['board']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.notifications>['board']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getNotificationsIdNotificationBoardFieldQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notifications(toValue(params))
        .board(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications>['board']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.notifications>['board']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.notifications>['board']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsIdNotificationBoardFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNotificationsIdNotificationBoardFieldQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notifications(toValue(params))
          .board(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationCardQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: Parameters<ReturnType<typeof client.notifications>['card']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'notifications',
    '/notifications/{idNotification}/card',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNotificationsIdNotificationCardQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: Parameters<ReturnType<typeof client.notifications>['card']['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationsIdNotificationCardQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notifications(toValue(params))
        .card.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['card']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['card']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsIdNotificationCardQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNotificationsIdNotificationCardQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notifications(toValue(params))
          .card.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationCardFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications>['card']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.notifications>['card']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'notifications',
    '/notifications/{idNotification}/card/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNotificationsIdNotificationCardFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications>['card']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.notifications>['card']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getNotificationsIdNotificationCardFieldQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notifications(toValue(params))
        .card(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications>['card']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['card']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['card']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsIdNotificationCardFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNotificationsIdNotificationCardFieldQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notifications(toValue(params))
          .card(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationDisplayQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: Parameters<ReturnType<typeof client.notifications>['display']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'notifications',
    '/notifications/{idNotification}/display',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNotificationsIdNotificationDisplayQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: Parameters<ReturnType<typeof client.notifications>['display']['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationsIdNotificationDisplayQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notifications(toValue(params))
        .display.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['display']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['display']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsIdNotificationDisplayQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNotificationsIdNotificationDisplayQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notifications(toValue(params))
          .display.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationEntitiesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: Parameters<ReturnType<typeof client.notifications>['entities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'notifications',
    '/notifications/{idNotification}/entities',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNotificationsIdNotificationEntitiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: Parameters<ReturnType<typeof client.notifications>['entities']['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationsIdNotificationEntitiesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notifications(toValue(params))
        .entities.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['entities']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['entities']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsIdNotificationEntitiesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNotificationsIdNotificationEntitiesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notifications(toValue(params))
          .entities.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationListQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: Parameters<ReturnType<typeof client.notifications>['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'notifications',
    '/notifications/{idNotification}/list',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNotificationsIdNotificationListQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: Parameters<ReturnType<typeof client.notifications>['list']['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationsIdNotificationListQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notifications(toValue(params))
        .list.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsIdNotificationListQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNotificationsIdNotificationListQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notifications(toValue(params))
          .list.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationListFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications>['list']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.notifications>['list']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'notifications',
    '/notifications/{idNotification}/list/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNotificationsIdNotificationListFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications>['list']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.notifications>['list']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getNotificationsIdNotificationListFieldQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notifications(toValue(params))
        .list(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications>['list']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['list']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>['list']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsIdNotificationListFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNotificationsIdNotificationListFieldQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notifications(toValue(params))
          .list(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationMemberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: Parameters<ReturnType<typeof client.notifications>['member']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'notifications',
    '/notifications/{idNotification}/member',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNotificationsIdNotificationMemberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: Parameters<ReturnType<typeof client.notifications>['member']['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationsIdNotificationMemberQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notifications(toValue(params))
        .member.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['member']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['member']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsIdNotificationMemberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNotificationsIdNotificationMemberQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notifications(toValue(params))
          .member.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationMemberFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications>['member']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.notifications>['member']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'notifications',
    '/notifications/{idNotification}/member/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNotificationsIdNotificationMemberFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications>['member']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.notifications>['member']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getNotificationsIdNotificationMemberFieldQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notifications(toValue(params))
        .member(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications>['member']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.notifications>['member']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.notifications>['member']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsIdNotificationMemberFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNotificationsIdNotificationMemberFieldQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notifications(toValue(params))
          .member(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationMemberCreatorQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: Parameters<ReturnType<typeof client.notifications>['memberCreator']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'notifications',
    '/notifications/{idNotification}/memberCreator',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNotificationsIdNotificationMemberCreatorQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: Parameters<ReturnType<typeof client.notifications>['memberCreator']['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationsIdNotificationMemberCreatorQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notifications(toValue(params))
        .memberCreator.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['memberCreator']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['memberCreator']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsIdNotificationMemberCreatorQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNotificationsIdNotificationMemberCreatorQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notifications(toValue(params))
          .memberCreator.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationMemberCreatorFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.notifications>['memberCreator']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.notifications>['memberCreator']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'notifications',
    '/notifications/{idNotification}/memberCreator/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNotificationsIdNotificationMemberCreatorFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.notifications>['memberCreator']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.notifications>['memberCreator']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNotificationsIdNotificationMemberCreatorFieldQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notifications(toValue(params))
        .memberCreator(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.notifications>['memberCreator']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.notifications>['memberCreator']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.notifications>['memberCreator']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsIdNotificationMemberCreatorFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNotificationsIdNotificationMemberCreatorFieldQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notifications(toValue(params))
          .memberCreator(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationOrganizationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: Parameters<ReturnType<typeof client.notifications>['organization']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'notifications',
    '/notifications/{idNotification}/organization',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNotificationsIdNotificationOrganizationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: Parameters<ReturnType<typeof client.notifications>['organization']['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationsIdNotificationOrganizationQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notifications(toValue(params))
        .organization.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['organization']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['organization']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsIdNotificationOrganizationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNotificationsIdNotificationOrganizationQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notifications(toValue(params))
          .organization.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNotificationsIdNotificationOrganizationFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications>['organization']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.notifications>['organization']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'notifications',
    '/notifications/{idNotification}/organization/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNotificationsIdNotificationOrganizationFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications>['organization']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.notifications>['organization']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNotificationsIdNotificationOrganizationFieldQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notifications(toValue(params))
        .organization(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications>['organization']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.notifications>['organization']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.notifications>['organization']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsIdNotificationOrganizationFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNotificationsIdNotificationOrganizationFieldQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notifications(toValue(params))
          .organization(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>) {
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
      const { data, error } = await client.notifications(toValue(params)).unread.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.notifications>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'notifications',
    '/notifications/{idNotification}/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNotificationsIdNotificationFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.notifications>>['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationsIdNotificationFieldQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notifications(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsIdNotificationFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNotificationsIdNotificationFieldQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notifications(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.organizations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.organizations.post>[0]
            options: Parameters<typeof client.organizations.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options: Parameters<ReturnType<typeof client.organizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{idOrg}', toValue(params), keyArgs] as const
}

export function getOrganizationsIdOrgQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options: Parameters<ReturnType<typeof client.organizations>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsIdOrgQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsIdOrgQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganizationsIdOrgQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
      const { data, error } = await client.organizations(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
      const { data, error } = await client.organizations(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options: Parameters<ReturnType<typeof client.organizations>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{idOrg}/actions', toValue(params), keyArgs] as const
}

export function getOrganizationsIdOrgActionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options: Parameters<ReturnType<typeof client.organizations>['actions']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsIdOrgActionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .actions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['actions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['actions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsIdOrgActionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganizationsIdOrgActionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .actions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganizationsIdOrgBoardsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options: Parameters<ReturnType<typeof client.organizations>['boards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{idOrg}/boards', toValue(params), keyArgs] as const
}

export function getOrganizationsIdOrgBoardsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options: Parameters<ReturnType<typeof client.organizations>['boards']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsIdOrgBoardsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .boards.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['boards']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['boards']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsIdOrgBoardsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganizationsIdOrgBoardsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .boards.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganizationsIdOrgBoardsFilterQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['boards']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.organizations>['boards']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{idOrg}/boards/{filter}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getOrganizationsIdOrgBoardsFilterQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['boards']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.organizations>['boards']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsIdOrgBoardsFilterQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .boards(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['boards']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['boards']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['boards']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsIdOrgBoardsFilterQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsIdOrgBoardsFilterQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .boards(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganizationsIdOrgDeltasQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options: Parameters<ReturnType<typeof client.organizations>['deltas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{idOrg}/deltas', toValue(params), keyArgs] as const
}

export function getOrganizationsIdOrgDeltasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options: Parameters<ReturnType<typeof client.organizations>['deltas']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsIdOrgDeltasQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .deltas.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['deltas']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['deltas']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsIdOrgDeltasQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganizationsIdOrgDeltasQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .deltas.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
      const { data, error } = await client.organizations(toValue(params)).desc.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
      const { data, error } = await client
        .organizations(toValue(params))
        .displayName.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
      const { data, error } = await client.organizations(toValue(params)).logo.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
      const { data, error } = await client.organizations(toValue(params)).logo.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options: Parameters<ReturnType<typeof client.organizations>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{idOrg}/members', toValue(params), keyArgs] as const
}

export function getOrganizationsIdOrgMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options: Parameters<ReturnType<typeof client.organizations>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsIdOrgMembersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .members.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsIdOrgMembersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganizationsIdOrgMembersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
      const { data, error } = await client.organizations(toValue(params)).members.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['members']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{idOrg}/members/{filter}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getOrganizationsIdOrgMembersFilterQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['members']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsIdOrgMembersFilterQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .members(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['members']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsIdOrgMembersFilterQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsIdOrgMembersFilterQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .members(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['members']>[0]>,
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
      const { data, error } = await client
        .organizations(toValue(params))
        .members(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['members']>['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['members']>['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['members']>[0]>,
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
        .organizations(toValue(params))
        .members(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['members']>[0]>,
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
        .organizations(toValue(params))
        .members(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['members']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['members']>['cards']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{idOrg}/members/{idMember}/cards',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getOrganizationsIdOrgMembersIdMemberCardsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['members']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['members']>['cards']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganizationsIdOrgMembersIdMemberCardsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .members(toValue(params2))
        .cards.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['members']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['members']>['cards']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsIdOrgMembersIdMemberCardsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsIdOrgMembersIdMemberCardsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .members(toValue(params2))
          .cards.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['members']>[0]>,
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
        .organizations(toValue(params))
        .members(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options: Parameters<ReturnType<typeof client.organizations>['membersInvited']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{idOrg}/membersInvited',
    toValue(params),
    keyArgs,
  ] as const
}

export function getOrganizationsIdOrgMembersInvitedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options: Parameters<ReturnType<typeof client.organizations>['membersInvited']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsIdOrgMembersInvitedQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .membersInvited.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['membersInvited']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['membersInvited']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsIdOrgMembersInvitedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganizationsIdOrgMembersInvitedQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .membersInvited.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganizationsIdOrgMembersInvitedFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['membersInvited']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['membersInvited']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{idOrg}/membersInvited/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getOrganizationsIdOrgMembersInvitedFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['membersInvited']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['membersInvited']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganizationsIdOrgMembersInvitedFieldQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .membersInvited(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['membersInvited']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['membersInvited']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['membersInvited']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsIdOrgMembersInvitedFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsIdOrgMembersInvitedFieldQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .membersInvited(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganizationsIdOrgMembershipsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options: Parameters<ReturnType<typeof client.organizations>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{idOrg}/memberships', toValue(params), keyArgs] as const
}

export function getOrganizationsIdOrgMembershipsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options: Parameters<ReturnType<typeof client.organizations>['memberships']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsIdOrgMembershipsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .memberships.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsIdOrgMembershipsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganizationsIdOrgMembershipsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .memberships.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganizationsIdOrgMembershipsIdMembershipQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['memberships']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{idOrg}/memberships/{idMembership}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getOrganizationsIdOrgMembershipsIdMembershipQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['memberships']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getOrganizationsIdOrgMembershipsIdMembershipQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .memberships(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['memberships']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsIdOrgMembershipsIdMembershipQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsIdOrgMembershipsIdMembershipQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .memberships(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['memberships']>[0]>,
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
        .organizations(toValue(params))
        .memberships(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['memberships']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
      const { data, error } = await client.organizations(toValue(params)).name.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
        .organizations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.organizations>['prefs']['associatedDomain']['put']
              >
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
        .organizations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
        .organizations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
        .organizations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
        .organizations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
        .organizations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
        .organizations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.organizations>['prefs']['googleAppsVersion']['put']
              >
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
        .organizations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['put']
              >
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
        .organizations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
        .organizations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
      const { data, error } = await client.organizations(toValue(params)).website.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.organizations>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{idOrg}/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getOrganizationsIdOrgFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.organizations>>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsIdOrgFieldQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsIdOrgFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganizationsIdOrgFieldQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchQueryKey(options: Parameters<typeof client.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search', keyArgs] as const
}

export function getSearchQueryOptions(options: Parameters<typeof client.search.get>[0]) {
  return {
    queryKey: getSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.get({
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

export function getSearchMembersQueryKey(options: Parameters<typeof client.search.members.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/members', keyArgs] as const
}

export function getSearchMembersQueryOptions(
  options: Parameters<typeof client.search.members.get>[0],
) {
  return {
    queryKey: getSearchMembersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.members.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchMembers<
  TData = Extract<Awaited<ReturnType<typeof client.search.members.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.members.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.search.members.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.search.members.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.members.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchMembersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.members.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sessions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sessions.post>[0]
            options: Parameters<typeof client.sessions.post>[1]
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

export function getSessionsSocketQueryOptions(
  options: Parameters<typeof client.sessions.socket.get>[0],
) {
  return {
    queryKey: getSessionsSocketQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sessions.socket.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSessionsSocket<
  TData = Extract<Awaited<ReturnType<typeof client.sessions.socket.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.socket.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sessions.socket.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sessions.socket.get>>, { error: null }>['data'],
          ReturnType<typeof getSessionsSocketQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sessions.socket.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSessionsSocketQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sessions.socket.get({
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

export function getPutSessionsIdSessionMutationKey() {
  return ['sessions', '/sessions/{idSession}', 'PUT'] as const
}

export function getPutSessionsIdSessionMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sessions>[0]>) {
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
      const { data, error } = await client.sessions(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSessionsIdSession<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sessions>[0]>) {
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
      const { data, error } = await client.sessions(toValue(params)).status.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  options: Parameters<ReturnType<typeof client.tokens>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tokens', '/tokens/{token}', toValue(params), keyArgs] as const
}

export function getTokensTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  options: Parameters<ReturnType<typeof client.tokens>['get']>[0],
) {
  return {
    queryKey: computed(() => getTokensTokenQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tokens(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTokensToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTokensTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tokens>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTokensTokenQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tokens(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteTokensTokenMutationKey() {
  return ['tokens', '/tokens/{token}', 'DELETE'] as const
}

export function getDeleteTokensTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>) {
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
      const { data, error } = await client.tokens(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTokensToken<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  options: Parameters<ReturnType<typeof client.tokens>['member']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tokens', '/tokens/{token}/member', toValue(params), keyArgs] as const
}

export function getTokensTokenMemberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  options: Parameters<ReturnType<typeof client.tokens>['member']['get']>[0],
) {
  return {
    queryKey: computed(() => getTokensTokenMemberQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tokens(toValue(params))
        .member.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tokens>['member']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tokens>['member']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTokensTokenMemberQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tokens>['member']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTokensTokenMemberQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tokens(toValue(params))
          .member.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTokensTokenMemberFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tokens>['member']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.tokens>['member']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'tokens',
    '/tokens/{token}/member/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTokensTokenMemberFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tokens>['member']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.tokens>['member']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTokensTokenMemberFieldQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tokens(toValue(params))
        .member(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tokens>['member']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['member']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['member']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTokensTokenMemberFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTokensTokenMemberFieldQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tokens(toValue(params))
          .member(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTokensTokenWebhooksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  options: Parameters<ReturnType<typeof client.tokens>['webhooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tokens', '/tokens/{token}/webhooks', toValue(params), keyArgs] as const
}

export function getTokensTokenWebhooksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  options: Parameters<ReturnType<typeof client.tokens>['webhooks']['get']>[0],
) {
  return {
    queryKey: computed(() => getTokensTokenWebhooksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tokens(toValue(params))
        .webhooks.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTokensTokenWebhooksQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTokensTokenWebhooksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tokens(toValue(params))
          .webhooks.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>) {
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
      const { data, error } = await client.tokens(toValue(params)).webhooks.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>) {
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
      const { data, error } = await client.tokens(toValue(params)).webhooks.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tokens>['webhooks']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'tokens',
    '/tokens/{token}/webhooks/{idWebhook}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTokensTokenWebhooksIdWebhookQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tokens>['webhooks']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTokensTokenWebhooksIdWebhookQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tokens(toValue(params))
        .webhooks(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tokens>['webhooks']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTokensTokenWebhooksIdWebhookQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getTokensTokenWebhooksIdWebhookQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tokens(toValue(params))
          .webhooks(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tokens>['webhooks']>[0]>,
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
      const { data, error } = await client
        .tokens(toValue(params))
        .webhooks(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tokens>['webhooks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tokens>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.tokens>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tokens', '/tokens/{token}/{field}', toValue(params), toValue(params2), keyArgs] as const
}

export function getTokensTokenFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tokens>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.tokens>>['get']>[0],
) {
  return {
    queryKey: computed(() => getTokensTokenFieldQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tokens(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tokens>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTokensTokenFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTokensTokenFieldQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tokens(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTypesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.types>[0]>,
  options: Parameters<ReturnType<typeof client.types>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['types', '/types/{id}', toValue(params), keyArgs] as const
}

export function getTypesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.types>[0]>,
  options: Parameters<ReturnType<typeof client.types>['get']>[0],
) {
  return {
    queryKey: computed(() => getTypesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .types(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.types>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.types>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.types>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.types>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTypesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTypesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .types(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.webhooks.post>[0]
            options: Parameters<typeof client.webhooks.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.webhooks.put>[0]
            options: Parameters<typeof client.webhooks.put>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks/{idWebhook}', toValue(params), keyArgs] as const
}

export function getWebhooksIdWebhookQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  return {
    queryKey: computed(() => getWebhooksIdWebhookQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webhooks(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksIdWebhook<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options: {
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
          ReturnType<typeof getWebhooksIdWebhookQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebhooksIdWebhookQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webhooks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWebhooksIdWebhookMutationKey() {
  return ['webhooks', '/webhooks/{idWebhook}', 'PUT'] as const
}

export function getPutWebhooksIdWebhookMutationOptions<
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
      options: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebhooksIdWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebhooksIdWebhook<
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
            options: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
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
      const { data, error } = await client.webhooks(toValue(params)).delete(body, options)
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
            options: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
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
      const { data, error } = await client.webhooks(toValue(params)).active.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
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
      const { data, error } = await client.webhooks(toValue(params)).callbackURL.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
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
      const { data, error } = await client.webhooks(toValue(params)).description.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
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
      const { data, error } = await client.webhooks(toValue(params)).idModel.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webhooks>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'webhooks',
    '/webhooks/{idWebhook}/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getWebhooksIdWebhookFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webhooks>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['get']>[0],
) {
  return {
    queryKey: computed(() => getWebhooksIdWebhookFieldQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webhooks(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webhooks>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksIdWebhookFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getWebhooksIdWebhookFieldQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webhooks(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
