import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostReadCoreAsyncBatchAnalyzeKey() {
  return ['read', '/read/core/asyncBatchAnalyze', 'POST'] as const
}

export function usePostReadCoreAsyncBatchAnalyze<
  TError = Exclude<
    Awaited<ReturnType<typeof client.read.core.asyncBatchAnalyze.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.read.core.asyncBatchAnalyze.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.read.core.asyncBatchAnalyze.post>[0]
      options?: Parameters<typeof client.read.core.asyncBatchAnalyze.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReadCoreAsyncBatchAnalyzeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.read.core.asyncBatchAnalyze.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.read.core.asyncBatchAnalyze.post>[0]
        options?: Parameters<typeof client.read.core.asyncBatchAnalyze.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.read.core.asyncBatchAnalyze.post>[0]
            options?: Parameters<typeof client.read.core.asyncBatchAnalyze.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.read.core.asyncBatchAnalyze.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReadOperationsOperationIdKey(
  params: Parameters<typeof client.read.operations>[0],
) {
  return ['read', '/read/operations/{operationId}', params] as const
}

export function useGetReadOperationsOperationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.read.operations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.read.operations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.read.operations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.read.operations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReadOperationsOperationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.read.operations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.read.operations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReadOperationsOperationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.read.operations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.read.operations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.read.operations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.read.operations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReadOperationsOperationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.read.operations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.read.operations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRecognizeTextKey() {
  return ['recognizeText', '/recognizeText', 'POST'] as const
}

export function usePostRecognizeText<
  TError = Exclude<Awaited<ReturnType<typeof client.recognizeText.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.recognizeText.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.recognizeText.post>[0]
      options: Parameters<typeof client.recognizeText.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRecognizeTextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.recognizeText.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.recognizeText.post>[0]
        options: Parameters<typeof client.recognizeText.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.recognizeText.post>[0]
            options: Parameters<typeof client.recognizeText.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.recognizeText.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTextOperationsOperationIdKey(
  params: Parameters<typeof client.textOperations>[0],
) {
  return ['textOperations', '/textOperations/{operationId}', params] as const
}

export function useGetTextOperationsOperationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.textOperations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.textOperations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.textOperations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.textOperations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTextOperationsOperationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.textOperations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.textOperations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTextOperationsOperationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.textOperations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.textOperations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.textOperations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.textOperations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTextOperationsOperationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.textOperations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.textOperations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
