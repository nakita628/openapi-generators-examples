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

export function getFeedConnectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.FeedConnections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.FeedConnections.get>>['error'], null>,
>(options?: Parameters<typeof client.FeedConnections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.FeedConnections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFeedConnectionsQueryKey>
  >({
    queryKey: getFeedConnectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.FeedConnections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFeedConnections<
  TData = Extract<Awaited<ReturnType<typeof client.FeedConnections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.FeedConnections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.FeedConnections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFeedConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.FeedConnections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFeedConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFeedConnections<
  TData = Extract<Awaited<ReturnType<typeof client.FeedConnections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.FeedConnections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.FeedConnections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFeedConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.FeedConnections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFeedConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.FeedConnections.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.FeedConnections.post>[0]
          options?: Parameters<typeof client.FeedConnections.post>[1]
        },
        TOnMutateResult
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

export function getFeedConnectionsIdQueryKey(params: Parameters<typeof client.FeedConnections>[0]) {
  return ['FeedConnections', '/FeedConnections/{id}', params] as const
}

export function getFeedConnectionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.FeedConnections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.FeedConnections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.FeedConnections>[0],
  options?: Parameters<ReturnType<typeof client.FeedConnections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.FeedConnections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFeedConnectionsIdQueryKey>
  >({
    queryKey: getFeedConnectionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .FeedConnections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.FeedConnections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.FeedConnections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFeedConnectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.FeedConnections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFeedConnectionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFeedConnectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.FeedConnections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.FeedConnections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.FeedConnections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.FeedConnections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFeedConnectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.FeedConnections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFeedConnectionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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

export function getStatementsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Statements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Statements.get>>['error'], null>,
>(options?: Parameters<typeof client.Statements.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Statements.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatementsQueryKey>
  >({
    queryKey: getStatementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Statements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatements<
  TData = Extract<Awaited<ReturnType<typeof client.Statements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Statements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Statements.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Statements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatements<
  TData = Extract<Awaited<ReturnType<typeof client.Statements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Statements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Statements.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Statements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Statements.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Statements.post>[0]
          options?: Parameters<typeof client.Statements.post>[1]
        },
        TOnMutateResult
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

export function getStatementsStatementIdQueryKey(params: Parameters<typeof client.Statements>[0]) {
  return ['Statements', '/Statements/{statementId}', params] as const
}

export function getStatementsStatementIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Statements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Statements>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Statements>[0],
  options?: Parameters<ReturnType<typeof client.Statements>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Statements>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatementsStatementIdQueryKey>
  >({
    queryKey: getStatementsStatementIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Statements(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatementsStatementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Statements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Statements>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Statements>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Statements>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatementsStatementIdQueryKey>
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
      ...getStatementsStatementIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatementsStatementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Statements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Statements>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Statements>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Statements>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatementsStatementIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Statements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatementsStatementIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
