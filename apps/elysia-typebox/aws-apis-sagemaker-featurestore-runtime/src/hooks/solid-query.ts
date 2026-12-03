import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getBatchGetRecordKey() {
  return ['BatchGetRecord'] as const
}

export function getFeatureGroupKey() {
  return ['FeatureGroup'] as const
}

export function getPostBatchGetRecordMutationKey() {
  return ['BatchGetRecord', '/BatchGetRecord', 'POST'] as const
}

export function getPostBatchGetRecordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchGetRecord.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.BatchGetRecord.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.BatchGetRecord.post>[0]
      options?: Parameters<typeof client.BatchGetRecord.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBatchGetRecordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.BatchGetRecord.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBatchGetRecord<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchGetRecord.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.BatchGetRecord.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.BatchGetRecord.post>[0]
            options?: Parameters<typeof client.BatchGetRecord.post>[1]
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
    const mutationDefaults = getPostBatchGetRecordMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutFeatureGroupFeatureGroupNameMutationKey() {
  return ['FeatureGroup', '/FeatureGroup/{FeatureGroupName}', 'PUT'] as const
}

export function getPutFeatureGroupFeatureGroupNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.FeatureGroup>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.FeatureGroup>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.FeatureGroup>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.FeatureGroup>['put']>[0]
      options?: Parameters<ReturnType<typeof client.FeatureGroup>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFeatureGroupFeatureGroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.FeatureGroup(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutFeatureGroupFeatureGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.FeatureGroup>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.FeatureGroup>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.FeatureGroup>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.FeatureGroup>['put']>[0]
            options?: Parameters<ReturnType<typeof client.FeatureGroup>['put']>[1]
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
    const mutationDefaults = getPutFeatureGroupFeatureGroupNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
