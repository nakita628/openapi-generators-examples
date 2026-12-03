import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getBatchGetRecordKey() {
  return ['BatchGetRecord'] as const
}

export function getFeatureGroupKey() {
  return ['FeatureGroup'] as const
}

export function getPostBatchGetRecordKey() {
  return ['BatchGetRecord', '/BatchGetRecord', 'POST'] as const
}

export function usePostBatchGetRecord<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchGetRecord.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.BatchGetRecord.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.BatchGetRecord.post>[0]
      options?: Parameters<typeof client.BatchGetRecord.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBatchGetRecordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.BatchGetRecord.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.BatchGetRecord.post>[0]
        options?: Parameters<typeof client.BatchGetRecord.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.BatchGetRecord.post>[0]
            options?: Parameters<typeof client.BatchGetRecord.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.BatchGetRecord.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutFeatureGroupFeatureGroupNameKey() {
  return ['FeatureGroup', '/FeatureGroup/{FeatureGroupName}', 'PUT'] as const
}

export function usePutFeatureGroupFeatureGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.FeatureGroup>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.FeatureGroup>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.FeatureGroup>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.FeatureGroup>['put']>[0]
        options?: Parameters<ReturnType<typeof client.FeatureGroup>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFeatureGroupFeatureGroupNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.FeatureGroup>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.FeatureGroup>['put']>[0]
        options?: Parameters<ReturnType<typeof client.FeatureGroup>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.FeatureGroup>['put']>[0]
            options?: Parameters<ReturnType<typeof client.FeatureGroup>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.FeatureGroup(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
