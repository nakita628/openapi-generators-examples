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

export function getV1betaKey() {
  return ['v1beta'] as const
}

export function getV1betaNameQueryKey(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{name}', params, keyArgs] as const
}

export function getV1betaNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaNameQueryKey>
  >({
    queryKey: getV1betaNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1betaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1betaNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1betaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1betaNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1betaParentExecutionsQueryKey(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['executions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/executions', params, keyArgs] as const
}

export function getV1betaParentExecutionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['executions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['executions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['executions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['executions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaParentExecutionsQueryKey>
  >({
    queryKey: getV1betaParentExecutionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta(params)
        .executions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1betaParentExecutions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['executions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['executions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['executions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaParentExecutionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['executions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1betaParentExecutionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1betaParentExecutions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['executions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['executions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['executions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaParentExecutionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['executions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1betaParentExecutionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1betaParentExecutionsMutationKey() {
  return ['v1beta', '/v1beta/{parent}/executions', 'POST'] as const
}

export function getPostV1betaParentExecutionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['executions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['executions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['executions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['executions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(params).executions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaParentExecutions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['executions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['executions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta>['executions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta>['executions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1betaParentExecutionsMutationOptions<TError, TOnMutateResult>(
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
