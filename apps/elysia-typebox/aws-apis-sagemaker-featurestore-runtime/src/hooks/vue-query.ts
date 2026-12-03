import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function usePostBatchGetRecord<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchGetRecord.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.BatchGetRecord.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.BatchGetRecord.post>[0]
            options?: Parameters<typeof client.BatchGetRecord.post>[1]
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
  const mutationDefaults = getPostBatchGetRecordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.FeatureGroup>[0]>) {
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
      const { data, error } = await client.FeatureGroup(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFeatureGroupFeatureGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.FeatureGroup>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.FeatureGroup>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFeatureGroupFeatureGroupNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
