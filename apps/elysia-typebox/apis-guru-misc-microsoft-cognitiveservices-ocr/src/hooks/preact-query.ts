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

export function getReadKey() {
  return ['read'] as const
}

export function getRecognizeTextKey() {
  return ['recognizeText'] as const
}

export function getTextOperationsKey() {
  return ['textOperations'] as const
}

export function getPostReadCoreAsyncBatchAnalyzeMutationKey() {
  return ['read', '/read/core/asyncBatchAnalyze', 'POST'] as const
}

export function getPostReadCoreAsyncBatchAnalyzeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.read.core.asyncBatchAnalyze.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.read.core.asyncBatchAnalyze.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.read.core.asyncBatchAnalyze.post>[0]
      options?: Parameters<typeof client.read.core.asyncBatchAnalyze.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReadCoreAsyncBatchAnalyzeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.read.core.asyncBatchAnalyze.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReadCoreAsyncBatchAnalyze<
  TError = Exclude<
    Awaited<ReturnType<typeof client.read.core.asyncBatchAnalyze.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.read.core.asyncBatchAnalyze.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.read.core.asyncBatchAnalyze.post>[0]
          options?: Parameters<typeof client.read.core.asyncBatchAnalyze.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReadCoreAsyncBatchAnalyzeMutationOptions<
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

export function getReadOperationsOperationIdQueryKey(
  params: Parameters<typeof client.read.operations>[0],
) {
  return ['read', '/read/operations/{operationId}', params] as const
}

export function getReadOperationsOperationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.read.operations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.read.operations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.read.operations>[0],
  options?: Parameters<ReturnType<typeof client.read.operations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.read.operations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReadOperationsOperationIdQueryKey>
  >({
    queryKey: getReadOperationsOperationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.read
        .operations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReadOperationsOperationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.read.operations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.read.operations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.read.operations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.read.operations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReadOperationsOperationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.read.operations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getReadOperationsOperationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReadOperationsOperationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.read.operations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.read.operations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.read.operations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.read.operations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReadOperationsOperationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.read.operations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getReadOperationsOperationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRecognizeTextMutationKey() {
  return ['recognizeText', '/recognizeText', 'POST'] as const
}

export function getPostRecognizeTextMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.recognizeText.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.recognizeText.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.recognizeText.post>[0]
      options: Parameters<typeof client.recognizeText.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecognizeTextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recognizeText.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRecognizeText<
  TError = Exclude<Awaited<ReturnType<typeof client.recognizeText.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.recognizeText.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.recognizeText.post>[0]
          options: Parameters<typeof client.recognizeText.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecognizeTextMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTextOperationsOperationIdQueryKey(
  params: Parameters<typeof client.textOperations>[0],
) {
  return ['textOperations', '/textOperations/{operationId}', params] as const
}

export function getTextOperationsOperationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.textOperations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.textOperations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.textOperations>[0],
  options?: Parameters<ReturnType<typeof client.textOperations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.textOperations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTextOperationsOperationIdQueryKey>
  >({
    queryKey: getTextOperationsOperationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .textOperations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTextOperationsOperationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.textOperations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.textOperations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.textOperations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.textOperations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTextOperationsOperationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.textOperations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTextOperationsOperationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTextOperationsOperationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.textOperations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.textOperations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.textOperations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.textOperations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTextOperationsOperationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.textOperations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTextOperationsOperationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
