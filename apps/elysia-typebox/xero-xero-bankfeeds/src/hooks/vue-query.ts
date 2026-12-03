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

export function getFeedConnectionsKey() {
  return ['FeedConnections'] as const
}

export function getStatementsKey() {
  return ['Statements'] as const
}

export function getFeedConnectionsQueryKey(
  options?: Parameters<typeof client.FeedConnections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['FeedConnections', '/FeedConnections', keyArgs] as const
}

export function getFeedConnectionsQueryOptions(
  options?: Parameters<typeof client.FeedConnections.get>[0],
) {
  return {
    queryKey: getFeedConnectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.FeedConnections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFeedConnections<
  TData = Extract<Awaited<ReturnType<typeof client.FeedConnections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.FeedConnections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.FeedConnections.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.FeedConnections.get>>, { error: null }>['data'],
          ReturnType<typeof getFeedConnectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.FeedConnections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFeedConnectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.FeedConnections.get({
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

export function getPostFeedConnectionsMutationKey() {
  return ['FeedConnections', '/FeedConnections', 'POST'] as const
}

export function getPostFeedConnectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.FeedConnections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.FeedConnections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.FeedConnections.post>[0]
      options?: Parameters<typeof client.FeedConnections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFeedConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.FeedConnections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFeedConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.FeedConnections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.FeedConnections.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.FeedConnections.post>[0]
            options?: Parameters<typeof client.FeedConnections.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFeedConnectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFeedConnectionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.FeedConnections>[0]>,
) {
  return ['FeedConnections', '/FeedConnections/{id}', toValue(params)] as const
}

export function getFeedConnectionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.FeedConnections>[0]>,
  options?: Parameters<ReturnType<typeof client.FeedConnections>['get']>[0],
) {
  return {
    queryKey: computed(() => getFeedConnectionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .FeedConnections(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFeedConnectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.FeedConnections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.FeedConnections>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.FeedConnections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.FeedConnections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.FeedConnections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFeedConnectionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.FeedConnections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFeedConnectionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .FeedConnections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostFeedConnectionsDeleteRequestsMutationKey() {
  return ['FeedConnections', '/FeedConnections/DeleteRequests', 'POST'] as const
}

export function getPostFeedConnectionsDeleteRequestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.FeedConnections.DeleteRequests.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.FeedConnections.DeleteRequests.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.FeedConnections.DeleteRequests.post>[0]
      options?: Parameters<typeof client.FeedConnections.DeleteRequests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFeedConnectionsDeleteRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.FeedConnections.DeleteRequests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFeedConnectionsDeleteRequests<
  TError = Exclude<
    Awaited<ReturnType<typeof client.FeedConnections.DeleteRequests.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.FeedConnections.DeleteRequests.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.FeedConnections.DeleteRequests.post>[0]
            options?: Parameters<typeof client.FeedConnections.DeleteRequests.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFeedConnectionsDeleteRequestsMutationOptions<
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

export function getStatementsQueryKey(options?: Parameters<typeof client.Statements.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Statements', '/Statements', keyArgs] as const
}

export function getStatementsQueryOptions(options?: Parameters<typeof client.Statements.get>[0]) {
  return {
    queryKey: getStatementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Statements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatements<
  TData = Extract<Awaited<ReturnType<typeof client.Statements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Statements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Statements.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Statements.get>>, { error: null }>['data'],
          ReturnType<typeof getStatementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Statements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Statements.get({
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

export function getPostStatementsMutationKey() {
  return ['Statements', '/Statements', 'POST'] as const
}

export function getPostStatementsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Statements.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Statements.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Statements.post>[0]
      options?: Parameters<typeof client.Statements.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStatementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Statements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStatements<
  TError = Exclude<Awaited<ReturnType<typeof client.Statements.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Statements.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Statements.post>[0]
            options?: Parameters<typeof client.Statements.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStatementsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStatementsStatementIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Statements>[0]>,
) {
  return ['Statements', '/Statements/{statementId}', toValue(params)] as const
}

export function getStatementsStatementIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Statements>[0]>,
  options?: Parameters<ReturnType<typeof client.Statements>['get']>[0],
) {
  return {
    queryKey: computed(() => getStatementsStatementIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Statements(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStatementsStatementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Statements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Statements>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Statements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Statements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Statements>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatementsStatementIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Statements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStatementsStatementIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Statements(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
