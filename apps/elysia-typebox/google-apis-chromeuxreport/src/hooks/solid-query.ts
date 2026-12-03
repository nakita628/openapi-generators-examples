import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1RecordsQueryHistoryRecordMutationKey() {
  return ['v1', '/v1/records:queryHistoryRecord', 'POST'] as const
}

export function getPostV1RecordsQueryHistoryRecordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['records:queryHistoryRecord']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['records:queryHistoryRecord']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['records:queryHistoryRecord']['post']>[0]
      options?: Parameters<(typeof client.v1)['records:queryHistoryRecord']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RecordsQueryHistoryRecordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['records:queryHistoryRecord'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1RecordsQueryHistoryRecord<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['records:queryHistoryRecord']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['records:queryHistoryRecord']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['records:queryHistoryRecord']['post']>[0]
            options?: Parameters<(typeof client.v1)['records:queryHistoryRecord']['post']>[1]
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
    const mutationDefaults = getPostV1RecordsQueryHistoryRecordMutationOptions<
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

export function getPostV1RecordsQueryRecordMutationKey() {
  return ['v1', '/v1/records:queryRecord', 'POST'] as const
}

export function getPostV1RecordsQueryRecordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['records:queryRecord']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['records:queryRecord']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['records:queryRecord']['post']>[0]
      options?: Parameters<(typeof client.v1)['records:queryRecord']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RecordsQueryRecordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['records:queryRecord'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1RecordsQueryRecord<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['records:queryRecord']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['records:queryRecord']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['records:queryRecord']['post']>[0]
            options?: Parameters<(typeof client.v1)['records:queryRecord']['post']>[1]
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
    const mutationDefaults = getPostV1RecordsQueryRecordMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
