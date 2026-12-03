import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getClassifierKey() {
  return ['classifier'] as const
}

export function getClassifierBusinessBatchIdQueryKey(
  params: Parameters<typeof client.classifier.business.batch>[0],
) {
  return ['classifier', '/classifier/business/batch/{id}', params] as const
}

export function getClassifierBusinessBatchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classifier.business.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classifier.business.batch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classifier.business.batch>[0],
  options?: Parameters<ReturnType<typeof client.classifier.business.batch>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.classifier.business.batch>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassifierBusinessBatchIdQueryKey>
  >({
    queryKey: getClassifierBusinessBatchIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.classifier.business
        .batch(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectClassifierBusinessBatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classifier.business.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classifier.business.batch>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.classifier.business.batch>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.classifier.business.batch>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassifierBusinessBatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.classifier.business.batch>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClassifierBusinessBatchIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getClassifierConsumerBatchIdQueryKey(
  params: Parameters<typeof client.classifier.consumer.batch>[0],
) {
  return ['classifier', '/classifier/consumer/batch/{id}', params] as const
}

export function getClassifierConsumerBatchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classifier.consumer.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classifier.consumer.batch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classifier.consumer.batch>[0],
  options?: Parameters<ReturnType<typeof client.classifier.consumer.batch>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.classifier.consumer.batch>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassifierConsumerBatchIdQueryKey>
  >({
    queryKey: getClassifierConsumerBatchIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.classifier.consumer
        .batch(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectClassifierConsumerBatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classifier.consumer.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classifier.consumer.batch>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.classifier.consumer.batch>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.classifier.consumer.batch>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassifierConsumerBatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.classifier.consumer.batch>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClassifierConsumerBatchIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}
