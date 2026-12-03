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

export function getAttemptsKey() {
  return ['attempts'] as const
}

export function getBookmarksKey() {
  return ['bookmarks'] as const
}

export function getBulkKey() {
  return ['bulk'] as const
}

export function getConnectionsKey() {
  return ['connections'] as const
}

export function getDestinationsKey() {
  return ['destinations'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getIntegrationsKey() {
  return ['integrations'] as const
}

export function getIssueTriggersKey() {
  return ['issue-triggers'] as const
}

export function getIssuesKey() {
  return ['issues'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getRequestsKey() {
  return ['requests'] as const
}

export function getSourcesKey() {
  return ['sources'] as const
}

export function getTeamsKey() {
  return ['teams'] as const
}

export function getTransformationsKey() {
  return ['transformations'] as const
}

export function getIssueTriggersQueryKey(
  options?: Parameters<(typeof client)['issue-triggers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['issue-triggers', '/issue-triggers', keyArgs] as const
}

export function getIssueTriggersQueryOptions(
  options?: Parameters<(typeof client)['issue-triggers']['get']>[0],
) {
  return {
    queryKey: getIssueTriggersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['issue-triggers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIssueTriggers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['issue-triggers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['issue-triggers']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['issue-triggers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['issue-triggers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIssueTriggersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['issue-triggers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIssueTriggersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['issue-triggers'].get({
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

export function getPutIssueTriggersMutationKey() {
  return ['issue-triggers', '/issue-triggers', 'PUT'] as const
}

export function getPutIssueTriggersMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['issue-triggers']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['issue-triggers']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['issue-triggers']['put']>[0]
      options?: Parameters<(typeof client)['issue-triggers']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIssueTriggersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['issue-triggers'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIssueTriggers<
  TError = Exclude<Awaited<ReturnType<(typeof client)['issue-triggers']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['issue-triggers']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['issue-triggers']['put']>[0]
            options?: Parameters<(typeof client)['issue-triggers']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIssueTriggersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostIssueTriggersMutationKey() {
  return ['issue-triggers', '/issue-triggers', 'POST'] as const
}

export function getPostIssueTriggersMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['issue-triggers']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['issue-triggers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['issue-triggers']['post']>[0]
      options?: Parameters<(typeof client)['issue-triggers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIssueTriggersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['issue-triggers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIssueTriggers<
  TError = Exclude<Awaited<ReturnType<(typeof client)['issue-triggers']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['issue-triggers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['issue-triggers']['post']>[0]
            options?: Parameters<(typeof client)['issue-triggers']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIssueTriggersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIssueTriggersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-triggers']>[0]>,
) {
  return ['issue-triggers', '/issue-triggers/{id}', toValue(params)] as const
}

export function getIssueTriggersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-triggers']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['issue-triggers']>['get']>[0],
) {
  return {
    queryKey: computed(() => getIssueTriggersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['issue-triggers'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIssueTriggersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-triggers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIssueTriggersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['issue-triggers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIssueTriggersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['issue-triggers'](toValue(params)).get({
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

export function getPutIssueTriggersIdMutationKey() {
  return ['issue-triggers', '/issue-triggers/{id}', 'PUT'] as const
}

export function getPutIssueTriggersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['issue-triggers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['issue-triggers']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['issue-triggers']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIssueTriggersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['issue-triggers'](toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIssueTriggersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-triggers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['issue-triggers']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['issue-triggers']>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIssueTriggersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIssueTriggersIdMutationKey() {
  return ['issue-triggers', '/issue-triggers/{id}', 'DELETE'] as const
}

export function getDeleteIssueTriggersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['issue-triggers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['issue-triggers']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['issue-triggers']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIssueTriggersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['issue-triggers'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIssueTriggersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-triggers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['issue-triggers']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['issue-triggers']>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIssueTriggersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutIssueTriggersIdDisableMutationKey() {
  return ['issue-triggers', '/issue-triggers/{id}/disable', 'PUT'] as const
}

export function getPutIssueTriggersIdDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['disable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['issue-triggers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['disable']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['issue-triggers']>['disable']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['issue-triggers']>['disable']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIssueTriggersIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['issue-triggers'](toValue(params)).disable.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutIssueTriggersIdDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['disable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-triggers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['disable']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['issue-triggers']>['disable']['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['issue-triggers']>['disable']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIssueTriggersIdDisableMutationOptions<TError, TOnMutateResult>(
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

export function getPutIssueTriggersIdEnableMutationKey() {
  return ['issue-triggers', '/issue-triggers/{id}/enable', 'PUT'] as const
}

export function getPutIssueTriggersIdEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['enable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['issue-triggers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['enable']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['issue-triggers']>['enable']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['issue-triggers']>['enable']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIssueTriggersIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['issue-triggers'](toValue(params)).enable.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutIssueTriggersIdEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['enable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-triggers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['enable']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['issue-triggers']>['enable']['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['issue-triggers']>['enable']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIssueTriggersIdEnableMutationOptions<TError, TOnMutateResult>(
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

export function getAttemptsQueryKey(options?: Parameters<typeof client.attempts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attempts', '/attempts', keyArgs] as const
}

export function getAttemptsQueryOptions(options?: Parameters<typeof client.attempts.get>[0]) {
  return {
    queryKey: getAttemptsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.attempts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAttempts<
  TData = Extract<Awaited<ReturnType<typeof client.attempts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attempts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.attempts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.attempts.get>>, { error: null }>['data'],
          ReturnType<typeof getAttemptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.attempts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAttemptsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.attempts.get({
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

export function getAttemptsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.attempts>[0]>,
) {
  return ['attempts', '/attempts/{id}', toValue(params)] as const
}

export function getAttemptsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.attempts>[0]>,
  options?: Parameters<ReturnType<typeof client.attempts>['get']>[0],
) {
  return {
    queryKey: computed(() => getAttemptsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .attempts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAttemptsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attempts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.attempts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.attempts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.attempts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.attempts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAttemptsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.attempts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAttemptsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .attempts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBookmarksQueryKey(options?: Parameters<typeof client.bookmarks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bookmarks', '/bookmarks', keyArgs] as const
}

export function getBookmarksQueryOptions(options?: Parameters<typeof client.bookmarks.get>[0]) {
  return {
    queryKey: getBookmarksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bookmarks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBookmarks<
  TData = Extract<Awaited<ReturnType<typeof client.bookmarks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bookmarks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.bookmarks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.bookmarks.get>>, { error: null }>['data'],
          ReturnType<typeof getBookmarksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bookmarks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBookmarksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bookmarks.get({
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

export function getPostBookmarksMutationKey() {
  return ['bookmarks', '/bookmarks', 'POST'] as const
}

export function getPostBookmarksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bookmarks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bookmarks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bookmarks.post>[0]
      options?: Parameters<typeof client.bookmarks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBookmarksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bookmarks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBookmarks<
  TError = Exclude<Awaited<ReturnType<typeof client.bookmarks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.bookmarks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.bookmarks.post>[0]
            options?: Parameters<typeof client.bookmarks.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBookmarksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBookmarksIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
) {
  return ['bookmarks', '/bookmarks/{id}', toValue(params)] as const
}

export function getBookmarksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  options?: Parameters<ReturnType<typeof client.bookmarks>['get']>[0],
) {
  return {
    queryKey: computed(() => getBookmarksIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bookmarks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBookmarksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bookmarks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBookmarksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bookmarks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBookmarksIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bookmarks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutBookmarksIdMutationKey() {
  return ['bookmarks', '/bookmarks/{id}', 'PUT'] as const
}

export function getPutBookmarksIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bookmarks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bookmarks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bookmarks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.bookmarks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBookmarksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bookmarks(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBookmarksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bookmarks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.bookmarks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.bookmarks>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBookmarksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBookmarksIdMutationKey() {
  return ['bookmarks', '/bookmarks/{id}', 'DELETE'] as const
}

export function getDeleteBookmarksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bookmarks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bookmarks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.bookmarks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBookmarksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bookmarks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBookmarksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.bookmarks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.bookmarks>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBookmarksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBookmarksIdRawBodyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
) {
  return ['bookmarks', '/bookmarks/{id}/raw_body', toValue(params)] as const
}

export function getBookmarksIdRawBodyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  options?: Parameters<ReturnType<typeof client.bookmarks>['raw_body']['get']>[0],
) {
  return {
    queryKey: computed(() => getBookmarksIdRawBodyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bookmarks(toValue(params))
        .raw_body.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBookmarksIdRawBody<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['raw_body']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['raw_body']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['raw_body']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['raw_body']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBookmarksIdRawBodyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bookmarks>['raw_body']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBookmarksIdRawBodyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bookmarks(toValue(params))
          .raw_body.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostBookmarksIdTriggerMutationKey() {
  return ['bookmarks', '/bookmarks/{id}/trigger', 'POST'] as const
}

export function getPostBookmarksIdTriggerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['trigger']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bookmarks>['trigger']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bookmarks>['trigger']['post']>[0]
      options?: Parameters<ReturnType<typeof client.bookmarks>['trigger']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBookmarksIdTriggerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bookmarks(toValue(params)).trigger.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBookmarksIdTrigger<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['trigger']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['trigger']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.bookmarks>['trigger']['post']>[0]
            options?: Parameters<ReturnType<typeof client.bookmarks>['trigger']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBookmarksIdTriggerMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDestinationsQueryKey(options?: Parameters<typeof client.destinations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['destinations', '/destinations', keyArgs] as const
}

export function getDestinationsQueryOptions(
  options?: Parameters<typeof client.destinations.get>[0],
) {
  return {
    queryKey: getDestinationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.destinations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDestinations<
  TData = Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
          ReturnType<typeof getDestinationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.destinations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDestinationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.destinations.get({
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

export function getPutDestinationsMutationKey() {
  return ['destinations', '/destinations', 'PUT'] as const
}

export function getPutDestinationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.destinations.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.destinations.put>[0]
      options?: Parameters<typeof client.destinations.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDestinationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.destinations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDestinations<
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.destinations.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.destinations.put>[0]
            options?: Parameters<typeof client.destinations.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDestinationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDestinationsMutationKey() {
  return ['destinations', '/destinations', 'POST'] as const
}

export function getPostDestinationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.destinations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.destinations.post>[0]
      options?: Parameters<typeof client.destinations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDestinationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.destinations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDestinations<
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.destinations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.destinations.post>[0]
            options?: Parameters<typeof client.destinations.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDestinationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDestinationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.destinations>[0]>,
) {
  return ['destinations', '/destinations/{id}', toValue(params)] as const
}

export function getDestinationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.destinations>[0]>,
  options?: Parameters<ReturnType<typeof client.destinations>['get']>[0],
) {
  return {
    queryKey: computed(() => getDestinationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .destinations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDestinationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.destinations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDestinationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.destinations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDestinationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .destinations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDestinationsIdMutationKey() {
  return ['destinations', '/destinations/{id}', 'PUT'] as const
}

export function getPutDestinationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.destinations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.destinations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.destinations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.destinations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDestinationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.destinations(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDestinationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.destinations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.destinations>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.destinations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.destinations>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDestinationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDestinationsIdMutationKey() {
  return ['destinations', '/destinations/{id}', 'DELETE'] as const
}

export function getDeleteDestinationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.destinations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.destinations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.destinations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.destinations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDestinationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.destinations(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDestinationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.destinations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.destinations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.destinations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.destinations>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDestinationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutDestinationsIdDisableMutationKey() {
  return ['destinations', '/destinations/{id}/disable', 'PUT'] as const
}

export function getPutDestinationsIdDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['disable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.destinations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.destinations>['disable']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.destinations>['disable']['put']>[0]
      options?: Parameters<ReturnType<typeof client.destinations>['disable']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDestinationsIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.destinations(toValue(params)).disable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDestinationsIdDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['disable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.destinations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.destinations>['disable']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.destinations>['disable']['put']>[0]
            options?: Parameters<ReturnType<typeof client.destinations>['disable']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDestinationsIdDisableMutationOptions<TError, TOnMutateResult>(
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

export function getPutDestinationsIdArchiveMutationKey() {
  return ['destinations', '/destinations/{id}/archive', 'PUT'] as const
}

export function getPutDestinationsIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['archive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.destinations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.destinations>['archive']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.destinations>['archive']['put']>[0]
      options?: Parameters<ReturnType<typeof client.destinations>['archive']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDestinationsIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.destinations(toValue(params)).archive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDestinationsIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['archive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.destinations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.destinations>['archive']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.destinations>['archive']['put']>[0]
            options?: Parameters<ReturnType<typeof client.destinations>['archive']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDestinationsIdArchiveMutationOptions<TError, TOnMutateResult>(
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

export function getPutDestinationsIdEnableMutationKey() {
  return ['destinations', '/destinations/{id}/enable', 'PUT'] as const
}

export function getPutDestinationsIdEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['enable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.destinations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.destinations>['enable']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.destinations>['enable']['put']>[0]
      options?: Parameters<ReturnType<typeof client.destinations>['enable']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDestinationsIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.destinations(toValue(params)).enable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDestinationsIdEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['enable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.destinations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.destinations>['enable']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.destinations>['enable']['put']>[0]
            options?: Parameters<ReturnType<typeof client.destinations>['enable']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDestinationsIdEnableMutationOptions<TError, TOnMutateResult>(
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

export function getPutDestinationsIdUnarchiveMutationKey() {
  return ['destinations', '/destinations/{id}/unarchive', 'PUT'] as const
}

export function getPutDestinationsIdUnarchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['unarchive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.destinations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.destinations>['unarchive']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.destinations>['unarchive']['put']>[0]
      options?: Parameters<ReturnType<typeof client.destinations>['unarchive']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDestinationsIdUnarchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .destinations(toValue(params))
        .unarchive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDestinationsIdUnarchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['unarchive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.destinations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.destinations>['unarchive']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.destinations>['unarchive']['put']>[0]
            options?: Parameters<ReturnType<typeof client.destinations>['unarchive']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDestinationsIdUnarchiveMutationOptions<TError, TOnMutateResult>(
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

export function getBulkEventsRetryQueryKey(
  options?: Parameters<typeof client.bulk.events.retry.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bulk', '/bulk/events/retry', keyArgs] as const
}

export function getBulkEventsRetryQueryOptions(
  options?: Parameters<typeof client.bulk.events.retry.get>[0],
) {
  return {
    queryKey: getBulkEventsRetryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bulk.events.retry.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBulkEventsRetry<
  TData = Extract<
    Awaited<ReturnType<typeof client.bulk.events.retry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.events.retry.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.bulk.events.retry.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.bulk.events.retry.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBulkEventsRetryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bulk.events.retry.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBulkEventsRetryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bulk.events.retry.get({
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

export function getPostBulkEventsRetryMutationKey() {
  return ['bulk', '/bulk/events/retry', 'POST'] as const
}

export function getPostBulkEventsRetryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.events.retry.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bulk.events.retry.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bulk.events.retry.post>[0]
      options?: Parameters<typeof client.bulk.events.retry.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBulkEventsRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bulk.events.retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBulkEventsRetry<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.events.retry.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.bulk.events.retry.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.bulk.events.retry.post>[0]
            options?: Parameters<typeof client.bulk.events.retry.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBulkEventsRetryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBulkEventsRetryPlanQueryKey(
  options?: Parameters<typeof client.bulk.events.retry.plan.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bulk', '/bulk/events/retry/plan', keyArgs] as const
}

export function getBulkEventsRetryPlanQueryOptions(
  options?: Parameters<typeof client.bulk.events.retry.plan.get>[0],
) {
  return {
    queryKey: getBulkEventsRetryPlanQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bulk.events.retry.plan.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBulkEventsRetryPlan<
  TData = Extract<
    Awaited<ReturnType<typeof client.bulk.events.retry.plan.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.events.retry.plan.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.bulk.events.retry.plan.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.bulk.events.retry.plan.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBulkEventsRetryPlanQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bulk.events.retry.plan.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBulkEventsRetryPlanQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bulk.events.retry.plan.get({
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

export function getBulkEventsRetryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bulk.events.retry>[0]>,
) {
  return ['bulk', '/bulk/events/retry/{id}', toValue(params)] as const
}

export function getBulkEventsRetryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bulk.events.retry>[0]>,
  options?: Parameters<ReturnType<typeof client.bulk.events.retry>['get']>[0],
) {
  return {
    queryKey: computed(() => getBulkEventsRetryIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bulk.events
        .retry(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBulkEventsRetryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bulk.events.retry>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bulk.events.retry>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bulk.events.retry>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bulk.events.retry>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bulk.events.retry>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBulkEventsRetryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bulk.events.retry>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBulkEventsRetryIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bulk.events
          .retry(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostBulkEventsRetryIdCancelMutationKey() {
  return ['bulk', '/bulk/events/retry/{id}/cancel', 'POST'] as const
}

export function getPostBulkEventsRetryIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bulk.events.retry>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.bulk.events.retry>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bulk.events.retry>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bulk.events.retry>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.bulk.events.retry>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBulkEventsRetryIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bulk.events
        .retry(toValue(params))
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBulkEventsRetryIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bulk.events.retry>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bulk.events.retry>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bulk.events.retry>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.bulk.events.retry>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.bulk.events.retry>['cancel']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBulkEventsRetryIdCancelMutationOptions<TError, TOnMutateResult>(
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

export function getEventsQueryKey(options?: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function getEventsQueryOptions(options?: Parameters<typeof client.events.get>[0]) {
  return {
    queryKey: getEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
          ReturnType<typeof getEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events.get({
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

export function getEventsIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>) {
  return ['events', '/events/{id}', toValue(params)] as const
}

export function getEventsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: Parameters<ReturnType<typeof client.events>['get']>[0],
) {
  return {
    queryKey: computed(() => getEventsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .events(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .events(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventsIdRawBodyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
) {
  return ['events', '/events/{id}/raw_body', toValue(params)] as const
}

export function getEventsIdRawBodyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: Parameters<ReturnType<typeof client.events>['raw_body']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventsIdRawBodyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .events(toValue(params))
        .raw_body.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventsIdRawBody<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['raw_body']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['raw_body']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['raw_body']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['raw_body']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsIdRawBodyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['raw_body']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventsIdRawBodyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .events(toValue(params))
          .raw_body.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostEventsIdRetryMutationKey() {
  return ['events', '/events/{id}/retry', 'POST'] as const
}

export function getPostEventsIdRetryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['retry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.events>['retry']['post']>[0]
      options?: Parameters<ReturnType<typeof client.events>['retry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsIdRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events(toValue(params)).retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsIdRetry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['retry']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.events>['retry']['post']>[0]
            options?: Parameters<ReturnType<typeof client.events>['retry']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsIdRetryMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutEventsIdMuteMutationKey() {
  return ['events', '/events/{id}/mute', 'PUT'] as const
}

export function getPutEventsIdMuteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['mute']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['mute']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.events>['mute']['put']>[0]
      options?: Parameters<ReturnType<typeof client.events>['mute']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEventsIdMuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events(toValue(params)).mute.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEventsIdMute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['mute']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['mute']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.events>['mute']['put']>[0]
            options?: Parameters<ReturnType<typeof client.events>['mute']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEventsIdMuteMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBulkIgnoredEventsRetryQueryKey(
  options?: Parameters<(typeof client.bulk)['ignored-events']['retry']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bulk', '/bulk/ignored-events/retry', keyArgs] as const
}

export function getBulkIgnoredEventsRetryQueryOptions(
  options?: Parameters<(typeof client.bulk)['ignored-events']['retry']['get']>[0],
) {
  return {
    queryKey: getBulkIgnoredEventsRetryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bulk['ignored-events'].retry.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBulkIgnoredEventsRetry<
  TData = Extract<
    Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBulkIgnoredEventsRetryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.bulk)['ignored-events']['retry']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBulkIgnoredEventsRetryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bulk['ignored-events'].retry.get({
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

export function getPostBulkIgnoredEventsRetryMutationKey() {
  return ['bulk', '/bulk/ignored-events/retry', 'POST'] as const
}

export function getPostBulkIgnoredEventsRetryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.bulk)['ignored-events']['retry']['post']>[0]
      options?: Parameters<(typeof client.bulk)['ignored-events']['retry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBulkIgnoredEventsRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bulk['ignored-events'].retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBulkIgnoredEventsRetry<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.bulk)['ignored-events']['retry']['post']>[0]
            options?: Parameters<(typeof client.bulk)['ignored-events']['retry']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBulkIgnoredEventsRetryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBulkIgnoredEventsRetryPlanQueryKey(
  options?: Parameters<(typeof client.bulk)['ignored-events']['retry']['plan']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bulk', '/bulk/ignored-events/retry/plan', keyArgs] as const
}

export function getBulkIgnoredEventsRetryPlanQueryOptions(
  options?: Parameters<(typeof client.bulk)['ignored-events']['retry']['plan']['get']>[0],
) {
  return {
    queryKey: getBulkIgnoredEventsRetryPlanQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bulk['ignored-events'].retry.plan.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBulkIgnoredEventsRetryPlan<
  TData = Extract<
    Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['plan']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['plan']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['plan']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['plan']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBulkIgnoredEventsRetryPlanQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.bulk)['ignored-events']['retry']['plan']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBulkIgnoredEventsRetryPlanQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bulk['ignored-events'].retry.plan.get({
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

export function getBulkIgnoredEventsRetryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.bulk)['ignored-events']['retry']>[0]>,
) {
  return ['bulk', '/bulk/ignored-events/retry/{id}', toValue(params)] as const
}

export function getBulkIgnoredEventsRetryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.bulk)['ignored-events']['retry']>[0]>,
  options?: Parameters<ReturnType<(typeof client.bulk)['ignored-events']['retry']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBulkIgnoredEventsRetryIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bulk['ignored-events']
        .retry(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBulkIgnoredEventsRetryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.bulk)['ignored-events']['retry']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.bulk)['ignored-events']['retry']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.bulk)['ignored-events']['retry']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.bulk)['ignored-events']['retry']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.bulk)['ignored-events']['retry']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBulkIgnoredEventsRetryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.bulk)['ignored-events']['retry']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBulkIgnoredEventsRetryIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bulk['ignored-events']
          .retry(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostBulkIgnoredEventsRetryIdCancelMutationKey() {
  return ['bulk', '/bulk/ignored-events/retry/{id}/cancel', 'POST'] as const
}

export function getPostBulkIgnoredEventsRetryIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.bulk)['ignored-events']['retry']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.bulk)['ignored-events']['retry']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.bulk)['ignored-events']['retry']>['cancel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.bulk)['ignored-events']['retry']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.bulk)['ignored-events']['retry']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBulkIgnoredEventsRetryIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bulk['ignored-events']
        .retry(toValue(params))
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBulkIgnoredEventsRetryIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.bulk)['ignored-events']['retry']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.bulk)['ignored-events']['retry']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.bulk)['ignored-events']['retry']>['cancel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.bulk)['ignored-events']['retry']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.bulk)['ignored-events']['retry']>['cancel']['post']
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
  const mutationDefaults = getPostBulkIgnoredEventsRetryIdCancelMutationOptions<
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

export function getIntegrationsQueryKey(options?: Parameters<typeof client.integrations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['integrations', '/integrations', keyArgs] as const
}

export function getIntegrationsQueryOptions(
  options?: Parameters<typeof client.integrations.get>[0],
) {
  return {
    queryKey: getIntegrationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.integrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIntegrations<
  TData = Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
          ReturnType<typeof getIntegrationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIntegrationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.integrations.get({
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

export function getPostIntegrationsMutationKey() {
  return ['integrations', '/integrations', 'POST'] as const
}

export function getPostIntegrationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.integrations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.integrations.post>[0]
      options?: Parameters<typeof client.integrations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntegrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIntegrations<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.integrations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.integrations.post>[0]
            options?: Parameters<typeof client.integrations.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIntegrationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIntegrationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.integrations>[0]>,
) {
  return ['integrations', '/integrations/{id}', toValue(params)] as const
}

export function getIntegrationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.integrations>[0]>,
  options?: Parameters<ReturnType<typeof client.integrations>['get']>[0],
) {
  return {
    queryKey: computed(() => getIntegrationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .integrations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIntegrationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.integrations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIntegrationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.integrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIntegrationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .integrations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutIntegrationsIdMutationKey() {
  return ['integrations', '/integrations/{id}', 'PUT'] as const
}

export function getPutIntegrationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.integrations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.integrations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.integrations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIntegrationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIntegrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.integrations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.integrations>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.integrations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.integrations>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIntegrationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIntegrationsIdMutationKey() {
  return ['integrations', '/integrations/{id}', 'DELETE'] as const
}

export function getDeleteIntegrationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.integrations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.integrations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.integrations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIntegrationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIntegrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.integrations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.integrations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.integrations>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIntegrationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutIntegrationsIdAttachSourceIdMutationKey() {
  return ['integrations', '/integrations/{id}/attach/{source_id}', 'PUT'] as const
}

export function getPutIntegrationsIdAttachSourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['attach']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.integrations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.integrations>['attach']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.integrations>['attach']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.integrations>['attach']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.integrations>['attach']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIntegrationsIdAttachSourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .integrations(toValue(params))
        .attach(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIntegrationsIdAttachSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['attach']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.integrations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.integrations>['attach']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.integrations>['attach']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.integrations>['attach']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.integrations>['attach']>['put']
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
  const mutationDefaults = getPutIntegrationsIdAttachSourceIdMutationOptions<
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

export function getPutIntegrationsIdDetachSourceIdMutationKey() {
  return ['integrations', '/integrations/{id}/detach/{source_id}', 'PUT'] as const
}

export function getPutIntegrationsIdDetachSourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['detach']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.integrations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.integrations>['detach']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.integrations>['detach']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.integrations>['detach']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.integrations>['detach']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIntegrationsIdDetachSourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .integrations(toValue(params))
        .detach(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIntegrationsIdDetachSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['detach']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.integrations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.integrations>['detach']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.integrations>['detach']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.integrations>['detach']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.integrations>['detach']>['put']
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
  const mutationDefaults = getPutIntegrationsIdDetachSourceIdMutationOptions<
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

export function getIssuesQueryKey(options?: Parameters<typeof client.issues.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['issues', '/issues', keyArgs] as const
}

export function getIssuesQueryOptions(options?: Parameters<typeof client.issues.get>[0]) {
  return {
    queryKey: getIssuesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.issues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIssues<
  TData = Extract<Awaited<ReturnType<typeof client.issues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.issues.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.issues.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.issues.get>>, { error: null }>['data'],
          ReturnType<typeof getIssuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.issues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIssuesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.issues.get({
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

export function getIssuesCountQueryKey(options?: Parameters<typeof client.issues.count.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['issues', '/issues/count', keyArgs] as const
}

export function getIssuesCountQueryOptions(
  options?: Parameters<typeof client.issues.count.get>[0],
) {
  return {
    queryKey: getIssuesCountQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.issues.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIssuesCount<
  TData = Extract<Awaited<ReturnType<typeof client.issues.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.issues.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.issues.count.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.issues.count.get>>, { error: null }>['data'],
          ReturnType<typeof getIssuesCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.issues.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIssuesCountQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.issues.count.get({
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

export function getIssuesIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.issues>[0]>) {
  return ['issues', '/issues/{id}', toValue(params)] as const
}

export function getIssuesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.issues>[0]>,
  options?: Parameters<ReturnType<typeof client.issues>['get']>[0],
) {
  return {
    queryKey: computed(() => getIssuesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .issues(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIssuesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.issues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.issues>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.issues>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.issues>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.issues>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIssuesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.issues>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIssuesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .issues(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutIssuesIdMutationKey() {
  return ['issues', '/issues/{id}', 'PUT'] as const
}

export function getPutIssuesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.issues>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.issues>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.issues>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.issues>['put']>[0]
      options?: Parameters<ReturnType<typeof client.issues>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIssuesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.issues(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIssuesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.issues>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.issues>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.issues>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.issues>['put']>[0]
            options?: Parameters<ReturnType<typeof client.issues>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIssuesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIssuesIdMutationKey() {
  return ['issues', '/issues/{id}', 'DELETE'] as const
}

export function getDeleteIssuesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.issues>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.issues>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.issues>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.issues>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.issues>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIssuesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.issues(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIssuesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.issues>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.issues>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.issues>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.issues>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.issues>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIssuesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRequestsQueryKey(options?: Parameters<typeof client.requests.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['requests', '/requests', keyArgs] as const
}

export function getRequestsQueryOptions(options?: Parameters<typeof client.requests.get>[0]) {
  return {
    queryKey: getRequestsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRequests<
  TData = Extract<Awaited<ReturnType<typeof client.requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.requests.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.requests.get>>, { error: null }>['data'],
          ReturnType<typeof getRequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRequestsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.requests.get({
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

export function getRequestsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.requests>[0]>,
) {
  return ['requests', '/requests/{id}', toValue(params)] as const
}

export function getRequestsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.requests>[0]>,
  options?: Parameters<ReturnType<typeof client.requests>['get']>[0],
) {
  return {
    queryKey: computed(() => getRequestsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .requests(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.requests>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.requests>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.requests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.requests>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRequestsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRequestsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .requests(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRequestsIdRawBodyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.requests>[0]>,
) {
  return ['requests', '/requests/{id}/raw_body', toValue(params)] as const
}

export function getRequestsIdRawBodyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.requests>[0]>,
  options?: Parameters<ReturnType<typeof client.requests>['raw_body']['get']>[0],
) {
  return {
    queryKey: computed(() => getRequestsIdRawBodyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .requests(toValue(params))
        .raw_body.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRequestsIdRawBody<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.requests>['raw_body']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requests>['raw_body']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.requests>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.requests>['raw_body']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.requests>['raw_body']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRequestsIdRawBodyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.requests>['raw_body']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRequestsIdRawBodyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .requests(toValue(params))
          .raw_body.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostRequestsIdRetryMutationKey() {
  return ['requests', '/requests/{id}/retry', 'POST'] as const
}

export function getPostRequestsIdRetryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requests>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.requests>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.requests>['retry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.requests>['retry']['post']>[0]
      options?: Parameters<ReturnType<typeof client.requests>['retry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRequestsIdRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.requests(toValue(params)).retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRequestsIdRetry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requests>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.requests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.requests>['retry']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.requests>['retry']['post']>[0]
            options?: Parameters<ReturnType<typeof client.requests>['retry']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRequestsIdRetryMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRequestsIdEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.requests>[0]>,
  options?: Parameters<ReturnType<typeof client.requests>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['requests', '/requests/{id}/events', toValue(params), keyArgs] as const
}

export function getRequestsIdEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.requests>[0]>,
  options?: Parameters<ReturnType<typeof client.requests>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getRequestsIdEventsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .requests(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRequestsIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.requests>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requests>['events']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.requests>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.requests>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.requests>['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRequestsIdEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.requests>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRequestsIdEventsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .requests(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRequestsIdIgnoredEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.requests>[0]>,
  options?: Parameters<ReturnType<typeof client.requests>['ignored_events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['requests', '/requests/{id}/ignored_events', toValue(params), keyArgs] as const
}

export function getRequestsIdIgnoredEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.requests>[0]>,
  options?: Parameters<ReturnType<typeof client.requests>['ignored_events']['get']>[0],
) {
  return {
    queryKey: computed(() => getRequestsIdIgnoredEventsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .requests(toValue(params))
        .ignored_events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRequestsIdIgnoredEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.requests>['ignored_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requests>['ignored_events']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.requests>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.requests>['ignored_events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.requests>['ignored_events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRequestsIdIgnoredEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.requests>['ignored_events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRequestsIdIgnoredEventsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .requests(toValue(params))
          .ignored_events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBulkRequestsRetryQueryKey(
  options?: Parameters<typeof client.bulk.requests.retry.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bulk', '/bulk/requests/retry', keyArgs] as const
}

export function getBulkRequestsRetryQueryOptions(
  options?: Parameters<typeof client.bulk.requests.retry.get>[0],
) {
  return {
    queryKey: getBulkRequestsRetryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bulk.requests.retry.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBulkRequestsRetry<
  TData = Extract<
    Awaited<ReturnType<typeof client.bulk.requests.retry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.requests.retry.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.bulk.requests.retry.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.bulk.requests.retry.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBulkRequestsRetryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bulk.requests.retry.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBulkRequestsRetryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bulk.requests.retry.get({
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

export function getPostBulkRequestsRetryMutationKey() {
  return ['bulk', '/bulk/requests/retry', 'POST'] as const
}

export function getPostBulkRequestsRetryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.requests.retry.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bulk.requests.retry.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bulk.requests.retry.post>[0]
      options?: Parameters<typeof client.bulk.requests.retry.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBulkRequestsRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bulk.requests.retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBulkRequestsRetry<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.requests.retry.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.bulk.requests.retry.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.bulk.requests.retry.post>[0]
            options?: Parameters<typeof client.bulk.requests.retry.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBulkRequestsRetryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBulkRequestsRetryPlanQueryKey(
  options?: Parameters<typeof client.bulk.requests.retry.plan.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bulk', '/bulk/requests/retry/plan', keyArgs] as const
}

export function getBulkRequestsRetryPlanQueryOptions(
  options?: Parameters<typeof client.bulk.requests.retry.plan.get>[0],
) {
  return {
    queryKey: getBulkRequestsRetryPlanQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bulk.requests.retry.plan.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBulkRequestsRetryPlan<
  TData = Extract<
    Awaited<ReturnType<typeof client.bulk.requests.retry.plan.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.requests.retry.plan.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.bulk.requests.retry.plan.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.bulk.requests.retry.plan.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBulkRequestsRetryPlanQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bulk.requests.retry.plan.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBulkRequestsRetryPlanQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bulk.requests.retry.plan.get({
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

export function getBulkRequestsRetryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bulk.requests.retry>[0]>,
) {
  return ['bulk', '/bulk/requests/retry/{id}', toValue(params)] as const
}

export function getBulkRequestsRetryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bulk.requests.retry>[0]>,
  options?: Parameters<ReturnType<typeof client.bulk.requests.retry>['get']>[0],
) {
  return {
    queryKey: computed(() => getBulkRequestsRetryIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bulk.requests
        .retry(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBulkRequestsRetryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bulk.requests.retry>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bulk.requests.retry>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bulk.requests.retry>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bulk.requests.retry>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bulk.requests.retry>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBulkRequestsRetryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bulk.requests.retry>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBulkRequestsRetryIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bulk.requests
          .retry(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostBulkRequestsRetryIdCancelMutationKey() {
  return ['bulk', '/bulk/requests/retry/{id}/cancel', 'POST'] as const
}

export function getPostBulkRequestsRetryIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bulk.requests.retry>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.bulk.requests.retry>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bulk.requests.retry>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bulk.requests.retry>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.bulk.requests.retry>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBulkRequestsRetryIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bulk.requests
        .retry(toValue(params))
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBulkRequestsRetryIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bulk.requests.retry>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bulk.requests.retry>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bulk.requests.retry>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.bulk.requests.retry>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.bulk.requests.retry>['cancel']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBulkRequestsRetryIdCancelMutationOptions<TError, TOnMutateResult>(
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

export function getSourcesQueryKey(options?: Parameters<typeof client.sources.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sources', '/sources', keyArgs] as const
}

export function getSourcesQueryOptions(options?: Parameters<typeof client.sources.get>[0]) {
  return {
    queryKey: getSourcesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSources<
  TData = Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
          ReturnType<typeof getSourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSourcesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sources.get({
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

export function getPutSourcesMutationKey() {
  return ['sources', '/sources', 'PUT'] as const
}

export function getPutSourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sources.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sources.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sources.put>[0]
      options?: Parameters<typeof client.sources.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sources.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSources<
  TError = Exclude<Awaited<ReturnType<typeof client.sources.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sources.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sources.put>[0]
            options?: Parameters<typeof client.sources.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSourcesMutationKey() {
  return ['sources', '/sources', 'POST'] as const
}

export function getPostSourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sources.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sources.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sources.post>[0]
      options?: Parameters<typeof client.sources.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSources<
  TError = Exclude<Awaited<ReturnType<typeof client.sources.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sources.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sources.post>[0]
            options?: Parameters<typeof client.sources.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSourcesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.sources>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sources', '/sources/{id}', toValue(params), keyArgs] as const
}

export function getSourcesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.sources>['get']>[0],
) {
  return {
    queryKey: computed(() => getSourcesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sources(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSourcesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSourcesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSourcesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sources(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSourcesIdMutationKey() {
  return ['sources', '/sources/{id}', 'PUT'] as const
}

export function getPutSourcesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sources>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sources>['put']>[0]
      options?: Parameters<ReturnType<typeof client.sources>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSourcesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sources(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSourcesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sources>['put']>[0]
            options?: Parameters<ReturnType<typeof client.sources>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSourcesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSourcesIdMutationKey() {
  return ['sources', '/sources/{id}', 'DELETE'] as const
}

export function getDeleteSourcesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sources>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sources>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sources>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSourcesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sources(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSourcesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sources>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sources>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSourcesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSourcesIdDisableMutationKey() {
  return ['sources', '/sources/{id}/disable', 'PUT'] as const
}

export function getPutSourcesIdDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['disable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sources>['disable']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sources>['disable']['put']>[0]
      options?: Parameters<ReturnType<typeof client.sources>['disable']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSourcesIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sources(toValue(params)).disable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSourcesIdDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['disable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['disable']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sources>['disable']['put']>[0]
            options?: Parameters<ReturnType<typeof client.sources>['disable']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSourcesIdDisableMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSourcesIdArchiveMutationKey() {
  return ['sources', '/sources/{id}/archive', 'PUT'] as const
}

export function getPutSourcesIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['archive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sources>['archive']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sources>['archive']['put']>[0]
      options?: Parameters<ReturnType<typeof client.sources>['archive']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSourcesIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sources(toValue(params)).archive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSourcesIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['archive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['archive']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sources>['archive']['put']>[0]
            options?: Parameters<ReturnType<typeof client.sources>['archive']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSourcesIdArchiveMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSourcesIdEnableMutationKey() {
  return ['sources', '/sources/{id}/enable', 'PUT'] as const
}

export function getPutSourcesIdEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['enable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sources>['enable']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sources>['enable']['put']>[0]
      options?: Parameters<ReturnType<typeof client.sources>['enable']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSourcesIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sources(toValue(params)).enable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSourcesIdEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['enable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['enable']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sources>['enable']['put']>[0]
            options?: Parameters<ReturnType<typeof client.sources>['enable']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSourcesIdEnableMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSourcesIdUnarchiveMutationKey() {
  return ['sources', '/sources/{id}/unarchive', 'PUT'] as const
}

export function getPutSourcesIdUnarchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['unarchive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sources>['unarchive']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sources>['unarchive']['put']>[0]
      options?: Parameters<ReturnType<typeof client.sources>['unarchive']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSourcesIdUnarchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sources(toValue(params)).unarchive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSourcesIdUnarchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['unarchive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['unarchive']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sources>['unarchive']['put']>[0]
            options?: Parameters<ReturnType<typeof client.sources>['unarchive']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSourcesIdUnarchiveMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutNotificationsWebhooksMutationKey() {
  return ['notifications', '/notifications/webhooks', 'PUT'] as const
}

export function getPutNotificationsWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.webhooks.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.notifications.webhooks.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.notifications.webhooks.put>[0]
      options?: Parameters<typeof client.notifications.webhooks.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNotificationsWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications.webhooks.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNotificationsWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.webhooks.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.notifications.webhooks.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.notifications.webhooks.put>[0]
            options?: Parameters<typeof client.notifications.webhooks.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNotificationsWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTeamsCurrentCustomDomainsQueryKey() {
  return ['teams', '/teams/current/custom_domains'] as const
}

export function getTeamsCurrentCustomDomainsQueryOptions(
  options?: Parameters<typeof client.teams.current.custom_domains.get>[0],
) {
  return {
    queryKey: getTeamsCurrentCustomDomainsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.teams.current.custom_domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTeamsCurrentCustomDomains<
  TData = Extract<
    Awaited<ReturnType<typeof client.teams.current.custom_domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.teams.current.custom_domains.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.teams.current.custom_domains.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.teams.current.custom_domains.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsCurrentCustomDomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.current.custom_domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTeamsCurrentCustomDomainsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.teams.current.custom_domains.get({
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

export function getPostTeamsCurrentCustomDomainsMutationKey() {
  return ['teams', '/teams/current/custom_domains', 'POST'] as const
}

export function getPostTeamsCurrentCustomDomainsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.teams.current.custom_domains.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.teams.current.custom_domains.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.teams.current.custom_domains.post>[0]
      options?: Parameters<typeof client.teams.current.custom_domains.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamsCurrentCustomDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams.current.custom_domains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamsCurrentCustomDomains<
  TError = Exclude<
    Awaited<ReturnType<typeof client.teams.current.custom_domains.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.teams.current.custom_domains.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.teams.current.custom_domains.post>[0]
            options?: Parameters<typeof client.teams.current.custom_domains.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTeamsCurrentCustomDomainsMutationOptions<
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

export function getDeleteTeamsCurrentCustomDomainsDomainIdMutationKey() {
  return ['teams', '/teams/current/custom_domains/{domain_id}', 'DELETE'] as const
}

export function getDeleteTeamsCurrentCustomDomainsDomainIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams.current.custom_domains>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.teams.current.custom_domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams.current.custom_domains>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.teams.current.custom_domains>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.teams.current.custom_domains>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTeamsCurrentCustomDomainsDomainIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams.current
        .custom_domains(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTeamsCurrentCustomDomainsDomainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams.current.custom_domains>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams.current.custom_domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams.current.custom_domains>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.teams.current.custom_domains>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.teams.current.custom_domains>['delete']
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
  const mutationDefaults = getDeleteTeamsCurrentCustomDomainsDomainIdMutationOptions<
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

export function getTransformationsQueryKey(
  options?: Parameters<typeof client.transformations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transformations', '/transformations', keyArgs] as const
}

export function getTransformationsQueryOptions(
  options?: Parameters<typeof client.transformations.get>[0],
) {
  return {
    queryKey: getTransformationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.transformations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTransformations<
  TData = Extract<Awaited<ReturnType<typeof client.transformations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transformations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.transformations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.transformations.get>>, { error: null }>['data'],
          ReturnType<typeof getTransformationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transformations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTransformationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.transformations.get({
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

export function getPutTransformationsMutationKey() {
  return ['transformations', '/transformations', 'PUT'] as const
}

export function getPutTransformationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transformations.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transformations.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transformations.put>[0]
      options?: Parameters<typeof client.transformations.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTransformationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transformations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTransformations<
  TError = Exclude<Awaited<ReturnType<typeof client.transformations.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.transformations.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.transformations.put>[0]
            options?: Parameters<typeof client.transformations.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTransformationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTransformationsMutationKey() {
  return ['transformations', '/transformations', 'POST'] as const
}

export function getPostTransformationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transformations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transformations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transformations.post>[0]
      options?: Parameters<typeof client.transformations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransformationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transformations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTransformations<
  TError = Exclude<Awaited<ReturnType<typeof client.transformations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.transformations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.transformations.post>[0]
            options?: Parameters<typeof client.transformations.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTransformationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTransformationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.transformations>[0]>,
) {
  return ['transformations', '/transformations/{id}', toValue(params)] as const
}

export function getTransformationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.transformations>[0]>,
  options?: Parameters<ReturnType<typeof client.transformations>['get']>[0],
) {
  return {
    queryKey: computed(() => getTransformationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .transformations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTransformationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transformations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transformations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.transformations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transformations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transformations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTransformationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transformations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTransformationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .transformations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutTransformationsIdMutationKey() {
  return ['transformations', '/transformations/{id}', 'PUT'] as const
}

export function getPutTransformationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transformations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.transformations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transformations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.transformations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.transformations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTransformationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transformations(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTransformationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transformations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.transformations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transformations>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.transformations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.transformations>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTransformationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTransformationsIdMutationKey() {
  return ['transformations', '/transformations/{id}', 'DELETE'] as const
}

export function getDeleteTransformationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transformations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.transformations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transformations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.transformations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.transformations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTransformationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transformations(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTransformationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transformations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.transformations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transformations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.transformations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.transformations>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTransformationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutTransformationsRunMutationKey() {
  return ['transformations', '/transformations/run', 'PUT'] as const
}

export function getPutTransformationsRunMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transformations.run.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transformations.run.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transformations.run.put>[0]
      options?: Parameters<typeof client.transformations.run.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTransformationsRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transformations.run.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTransformationsRun<
  TError = Exclude<Awaited<ReturnType<typeof client.transformations.run.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transformations.run.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transformations.run.put>[0]
            options?: Parameters<typeof client.transformations.run.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTransformationsRunMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTransformationsIdExecutionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.transformations>[0]>,
  options?: Parameters<ReturnType<typeof client.transformations>['executions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transformations', '/transformations/{id}/executions', toValue(params), keyArgs] as const
}

export function getTransformationsIdExecutionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.transformations>[0]>,
  options?: Parameters<ReturnType<typeof client.transformations>['executions']['get']>[0],
) {
  return {
    queryKey: computed(() => getTransformationsIdExecutionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .transformations(toValue(params))
        .executions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTransformationsIdExecutions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transformations>['executions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transformations>['executions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.transformations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transformations>['executions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transformations>['executions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTransformationsIdExecutionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transformations>['executions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTransformationsIdExecutionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .transformations(toValue(params))
          .executions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTransformationsIdExecutionsExecutionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.transformations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.transformations>['executions']>[0]>,
) {
  return [
    'transformations',
    '/transformations/{id}/executions/{execution_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTransformationsIdExecutionsExecutionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.transformations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.transformations>['executions']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.transformations>['executions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getTransformationsIdExecutionsExecutionIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .transformations(toValue(params))
        .executions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTransformationsIdExecutionsExecutionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.transformations>['executions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.transformations>['executions']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.transformations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.transformations>['executions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.transformations>['executions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.transformations>['executions']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTransformationsIdExecutionsExecutionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.transformations>['executions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTransformationsIdExecutionsExecutionIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .transformations(toValue(params))
          .executions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConnectionsQueryKey(options?: Parameters<typeof client.connections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connections', '/connections', keyArgs] as const
}

export function getConnectionsQueryOptions(options?: Parameters<typeof client.connections.get>[0]) {
  return {
    queryKey: getConnectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConnections<
  TData = Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
          ReturnType<typeof getConnectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConnectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.connections.get({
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

export function getPutConnectionsMutationKey() {
  return ['connections', '/connections', 'PUT'] as const
}

export function getPutConnectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connections.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connections.put>[0]
      options?: Parameters<typeof client.connections.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.connections.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.connections.put>[0]
            options?: Parameters<typeof client.connections.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConnectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConnectionsMutationKey() {
  return ['connections', '/connections', 'POST'] as const
}

export function getPostConnectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connections.post>[0]
      options?: Parameters<typeof client.connections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.connections.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.connections.post>[0]
            options?: Parameters<typeof client.connections.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConnectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConnectionsCountQueryKey(
  options?: Parameters<typeof client.connections.count.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connections', '/connections/count', keyArgs] as const
}

export function getConnectionsCountQueryOptions(
  options?: Parameters<typeof client.connections.count.get>[0],
) {
  return {
    queryKey: getConnectionsCountQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.connections.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConnectionsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.connections.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.connections.count.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.connections.count.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConnectionsCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connections.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConnectionsCountQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.connections.count.get({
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

export function getConnectionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>,
) {
  return ['connections', '/connections/{id}', toValue(params)] as const
}

export function getConnectionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>,
  options?: Parameters<ReturnType<typeof client.connections>['get']>[0],
) {
  return {
    queryKey: computed(() => getConnectionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .connections(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useConnectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConnectionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getConnectionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .connections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutConnectionsIdMutationKey() {
  return ['connections', '/connections/{id}', 'PUT'] as const
}

export function getPutConnectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.connections>['put']>[0]
      options?: Parameters<ReturnType<typeof client.connections>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connections>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.connections>['put']>[0]
            options?: Parameters<ReturnType<typeof client.connections>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConnectionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteConnectionsIdMutationKey() {
  return ['connections', '/connections/{id}', 'DELETE'] as const
}

export function getDeleteConnectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.connections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.connections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConnectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.connections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.connections>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteConnectionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutConnectionsIdDisableMutationKey() {
  return ['connections', '/connections/{id}/disable', 'PUT'] as const
}

export function getPutConnectionsIdDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['disable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['disable']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.connections>['disable']['put']>[0]
      options?: Parameters<ReturnType<typeof client.connections>['disable']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectionsIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(toValue(params)).disable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnectionsIdDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['disable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connections>['disable']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.connections>['disable']['put']>[0]
            options?: Parameters<ReturnType<typeof client.connections>['disable']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConnectionsIdDisableMutationOptions<TError, TOnMutateResult>(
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

export function getPutConnectionsIdArchiveMutationKey() {
  return ['connections', '/connections/{id}/archive', 'PUT'] as const
}

export function getPutConnectionsIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['archive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['archive']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.connections>['archive']['put']>[0]
      options?: Parameters<ReturnType<typeof client.connections>['archive']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectionsIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(toValue(params)).archive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnectionsIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['archive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connections>['archive']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.connections>['archive']['put']>[0]
            options?: Parameters<ReturnType<typeof client.connections>['archive']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConnectionsIdArchiveMutationOptions<TError, TOnMutateResult>(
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

export function getPutConnectionsIdEnableMutationKey() {
  return ['connections', '/connections/{id}/enable', 'PUT'] as const
}

export function getPutConnectionsIdEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['enable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['enable']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.connections>['enable']['put']>[0]
      options?: Parameters<ReturnType<typeof client.connections>['enable']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectionsIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(toValue(params)).enable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnectionsIdEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['enable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connections>['enable']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.connections>['enable']['put']>[0]
            options?: Parameters<ReturnType<typeof client.connections>['enable']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConnectionsIdEnableMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutConnectionsIdUnarchiveMutationKey() {
  return ['connections', '/connections/{id}/unarchive', 'PUT'] as const
}

export function getPutConnectionsIdUnarchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['unarchive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['unarchive']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.connections>['unarchive']['put']>[0]
      options?: Parameters<ReturnType<typeof client.connections>['unarchive']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectionsIdUnarchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(toValue(params)).unarchive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnectionsIdUnarchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['unarchive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connections>['unarchive']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.connections>['unarchive']['put']>[0]
            options?: Parameters<ReturnType<typeof client.connections>['unarchive']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConnectionsIdUnarchiveMutationOptions<TError, TOnMutateResult>(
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

export function getPutConnectionsIdPauseMutationKey() {
  return ['connections', '/connections/{id}/pause', 'PUT'] as const
}

export function getPutConnectionsIdPauseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['pause']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['pause']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.connections>['pause']['put']>[0]
      options?: Parameters<ReturnType<typeof client.connections>['pause']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectionsIdPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(toValue(params)).pause.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnectionsIdPause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['pause']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connections>['pause']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.connections>['pause']['put']>[0]
            options?: Parameters<ReturnType<typeof client.connections>['pause']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConnectionsIdPauseMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutConnectionsIdUnpauseMutationKey() {
  return ['connections', '/connections/{id}/unpause', 'PUT'] as const
}

export function getPutConnectionsIdUnpauseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['unpause']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['unpause']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.connections>['unpause']['put']>[0]
      options?: Parameters<ReturnType<typeof client.connections>['unpause']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectionsIdUnpauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(toValue(params)).unpause.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnectionsIdUnpause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['unpause']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connections>['unpause']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.connections>['unpause']['put']>[0]
            options?: Parameters<ReturnType<typeof client.connections>['unpause']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConnectionsIdUnpauseMutationOptions<TError, TOnMutateResult>(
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
