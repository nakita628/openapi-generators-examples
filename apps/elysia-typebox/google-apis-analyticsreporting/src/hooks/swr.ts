import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV4Key() {
  return ['v4'] as const
}

export function getPostV4ReportsBatchGetKey() {
  return ['v4', '/v4/reports:batchGet', 'POST'] as const
}

export function usePostV4ReportsBatchGet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v4)['reports:batchGet']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v4)['reports:batchGet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v4)['reports:batchGet']['post']>[0]
      options?: Parameters<(typeof client.v4)['reports:batchGet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4ReportsBatchGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v4)['reports:batchGet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v4)['reports:batchGet']['post']>[0]
        options?: Parameters<(typeof client.v4)['reports:batchGet']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v4)['reports:batchGet']['post']>[0]
            options?: Parameters<(typeof client.v4)['reports:batchGet']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4['reports:batchGet'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4UserActivitySearchKey() {
  return ['v4', '/v4/userActivity:search', 'POST'] as const
}

export function usePostV4UserActivitySearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v4)['userActivity:search']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v4)['userActivity:search']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v4)['userActivity:search']['post']>[0]
      options?: Parameters<(typeof client.v4)['userActivity:search']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4UserActivitySearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v4)['userActivity:search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v4)['userActivity:search']['post']>[0]
        options?: Parameters<(typeof client.v4)['userActivity:search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v4)['userActivity:search']['post']>[0]
            options?: Parameters<(typeof client.v4)['userActivity:search']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4['userActivity:search'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
