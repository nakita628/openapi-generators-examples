import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiV1EventsKey() {
  return ['api', '/api/v1/events', 'POST'] as const
}

export function usePostApiV1Events<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.events.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.events.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.events.post>[0]
      options?: Parameters<typeof client.api.v1.events.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1EventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.events.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.events.post>[0]
        options?: Parameters<typeof client.api.v1.events.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.events.post>[0]
            options?: Parameters<typeof client.api.v1.events.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.events.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3BatchesKey() {
  return ['api', '/api/v3/batches', 'POST'] as const
}

export function usePostApiV3Batches<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.batches.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.batches.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.batches.post>[0]
      options?: Parameters<typeof client.api.v3.batches.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3BatchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.batches.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.batches.post>[0]
        options?: Parameters<typeof client.api.v3.batches.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.batches.post>[0]
            options?: Parameters<typeof client.api.v3.batches.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.batches.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3BatchesBatchIdItemsKey() {
  return ['api', '/api/v3/batches/{batchId}/items', 'POST'] as const
}

export function usePostApiV3BatchesBatchIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.batches>['items']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.batches>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.batches>['items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.batches>['items']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.batches>['items']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3BatchesBatchIdItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.batches>['items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.batches>['items']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.batches>['items']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.batches>['items']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.batches>['items']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .batches(params)
          .items.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
