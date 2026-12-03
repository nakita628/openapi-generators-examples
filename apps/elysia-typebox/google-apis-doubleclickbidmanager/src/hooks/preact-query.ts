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

export function getQueriesKey() {
  return ['queries'] as const
}

export function getQueryKey() {
  return ['query'] as const
}

export function getQueriesQueryKey(options?: Parameters<typeof client.queries.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['queries', '/queries', keyArgs] as const
}

export function getQueriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.queries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.queries.get>>['error'], null>,
>(options?: Parameters<typeof client.queries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.queries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQueriesQueryKey>
  >({
    queryKey: getQueriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.queries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useQueries<
  TData = Extract<Awaited<ReturnType<typeof client.queries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.queries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.queries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQueriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.queries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getQueriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQueries<
  TData = Extract<Awaited<ReturnType<typeof client.queries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.queries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.queries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQueriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.queries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getQueriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getQueriesQueryIdReportsQueryKey(
  params: Parameters<typeof client.queries>[0],
  options?: Parameters<ReturnType<typeof client.queries>['reports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['queries', '/queries/{queryId}/reports', params, keyArgs] as const
}

export function getQueriesQueryIdReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queries>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queries>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queries>[0],
  options?: Parameters<ReturnType<typeof client.queries>['reports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.queries>['reports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQueriesQueryIdReportsQueryKey>
  >({
    queryKey: getQueriesQueryIdReportsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .queries(params)
        .reports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQueriesQueryIdReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queries>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queries>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queries>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.queries>['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQueriesQueryIdReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queries>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getQueriesQueryIdReportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQueriesQueryIdReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queries>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queries>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queries>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.queries>['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQueriesQueryIdReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queries>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getQueriesQueryIdReportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostQueryMutationKey() {
  return ['query', '/query', 'POST'] as const
}

export function getPostQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.query.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.query.post>[0]
      options?: Parameters<typeof client.query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.query.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.query.post>[0]
          options?: Parameters<typeof client.query.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQueryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQueryQueryIdQueryKey(params: Parameters<typeof client.query>[0]) {
  return ['query', '/query/{queryId}', params] as const
}

export function getQueryQueryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.query>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.query>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.query>[0],
  options?: Parameters<ReturnType<typeof client.query>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.query>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQueryQueryIdQueryKey>
  >({
    queryKey: getQueryQueryIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .query(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQueryQueryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.query>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.query>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.query>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.query>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQueryQueryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.query>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getQueryQueryIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQueryQueryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.query>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.query>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.query>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.query>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQueryQueryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.query>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getQueryQueryIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostQueryQueryIdMutationKey() {
  return ['query', '/query/{queryId}', 'POST'] as const
}

export function getPostQueryQueryIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.query>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.query>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.query>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.query>['post']>[0]
      options?: Parameters<ReturnType<typeof client.query>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueryQueryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.query(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueryQueryId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.query>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.query>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.query>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.query>['post']>[0]
          options?: Parameters<ReturnType<typeof client.query>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQueryQueryIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteQueryQueryIdMutationKey() {
  return ['query', '/query/{queryId}', 'DELETE'] as const
}

export function getDeleteQueryQueryIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.query>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.query>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.query>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.query>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.query>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteQueryQueryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.query(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteQueryQueryId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.query>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.query>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.query>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.query>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.query>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteQueryQueryIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
