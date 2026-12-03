import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getClassifierKey() {
  return ['classifier'] as const
}

export function getGetClassifierBusinessBatchIdKey(
  params: Parameters<typeof client.classifier.business.batch>[0],
) {
  return ['classifier', '/classifier/business/batch/{id}', params] as const
}

export function useGetClassifierBusinessBatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classifier.business.batch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classifier.business.batch>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classifier.business.batch>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.classifier.business.batch>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassifierBusinessBatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classifier.business.batch>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.classifier.business.batch(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClassifierBusinessBatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classifier.business.batch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classifier.business.batch>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classifier.business.batch>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.classifier.business.batch>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassifierBusinessBatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classifier.business.batch>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.classifier.business.batch(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetClassifierConsumerBatchIdKey(
  params: Parameters<typeof client.classifier.consumer.batch>[0],
) {
  return ['classifier', '/classifier/consumer/batch/{id}', params] as const
}

export function useGetClassifierConsumerBatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classifier.consumer.batch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classifier.consumer.batch>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classifier.consumer.batch>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.classifier.consumer.batch>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassifierConsumerBatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classifier.consumer.batch>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.classifier.consumer.batch(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClassifierConsumerBatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classifier.consumer.batch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classifier.consumer.batch>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classifier.consumer.batch>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.classifier.consumer.batch>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassifierConsumerBatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classifier.consumer.batch>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.classifier.consumer.batch(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
