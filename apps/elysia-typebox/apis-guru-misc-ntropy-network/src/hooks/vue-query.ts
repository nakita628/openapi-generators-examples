import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getClassifierKey() {
  return ['classifier'] as const
}

export function getClassifierBusinessBatchIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.classifier.business.batch>[0]>,
) {
  return ['classifier', '/classifier/business/batch/{id}', toValue(params)] as const
}

export function getClassifierBusinessBatchIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.classifier.business.batch>[0]>,
  options?: Parameters<ReturnType<typeof client.classifier.business.batch>['get']>[0],
) {
  return {
    queryKey: computed(() => getClassifierBusinessBatchIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.classifier.business
        .batch(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClassifierBusinessBatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classifier.business.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classifier.business.batch>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.classifier.business.batch>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.classifier.business.batch>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.classifier.business.batch>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClassifierBusinessBatchIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.classifier.business.batch>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClassifierBusinessBatchIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.classifier.business
          .batch(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClassifierConsumerBatchIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.classifier.consumer.batch>[0]>,
) {
  return ['classifier', '/classifier/consumer/batch/{id}', toValue(params)] as const
}

export function getClassifierConsumerBatchIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.classifier.consumer.batch>[0]>,
  options?: Parameters<ReturnType<typeof client.classifier.consumer.batch>['get']>[0],
) {
  return {
    queryKey: computed(() => getClassifierConsumerBatchIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.classifier.consumer
        .batch(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClassifierConsumerBatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classifier.consumer.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classifier.consumer.batch>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.classifier.consumer.batch>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.classifier.consumer.batch>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.classifier.consumer.batch>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClassifierConsumerBatchIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.classifier.consumer.batch>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClassifierConsumerBatchIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.classifier.consumer
          .batch(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
