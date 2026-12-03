import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createFeedConnections<
  TData = Extract<Awaited<ReturnType<typeof client.FeedConnections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.FeedConnections.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.FeedConnections.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFeedConnectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.FeedConnections.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFeedConnectionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostFeedConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.FeedConnections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.FeedConnections.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.FeedConnections.post>[0]
            options?: Parameters<typeof client.FeedConnections.post>[1]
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
    const mutationDefaults = getPostFeedConnectionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createFeedConnectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.FeedConnections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.FeedConnections>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.FeedConnections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.FeedConnections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFeedConnectionsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.FeedConnections>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFeedConnectionsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostFeedConnectionsDeleteRequests<
  TError = Exclude<
    Awaited<ReturnType<typeof client.FeedConnections.DeleteRequests.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFeedConnectionsDeleteRequestsMutationOptions<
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

export function createStatements<
  TData = Extract<Awaited<ReturnType<typeof client.Statements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Statements.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Statements.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStatementsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Statements.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatementsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostStatements<
  TError = Exclude<Awaited<ReturnType<typeof client.Statements.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Statements.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Statements.post>[0]
            options?: Parameters<typeof client.Statements.post>[1]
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
    const mutationDefaults = getPostStatementsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createStatementsStatementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Statements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Statements>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Statements>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Statements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStatementsStatementIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Statements>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatementsStatementIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
