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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.read.operations>[0]>,
) {
  return ['read', '/read/operations/{operationId}', toValue(params)] as const
}

export function getReadOperationsOperationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.read.operations>[0]>,
  options?: Parameters<ReturnType<typeof client.read.operations>['get']>[0],
) {
  return {
    queryKey: computed(() => getReadOperationsOperationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.read
        .operations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.read.operations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.read.operations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.read.operations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReadOperationsOperationIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getReadOperationsOperationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.read
          .operations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.recognizeText.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.recognizeText.post>[0]
            options: Parameters<typeof client.recognizeText.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.textOperations>[0]>,
) {
  return ['textOperations', '/textOperations/{operationId}', toValue(params)] as const
}

export function getTextOperationsOperationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.textOperations>[0]>,
  options?: Parameters<ReturnType<typeof client.textOperations>['get']>[0],
) {
  return {
    queryKey: computed(() => getTextOperationsOperationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .textOperations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.textOperations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.textOperations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.textOperations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTextOperationsOperationIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTextOperationsOperationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .textOperations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
