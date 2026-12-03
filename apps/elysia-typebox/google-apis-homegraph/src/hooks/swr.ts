import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1DevicesQueryKey() {
  return ['v1', '/v1/devices:query', 'POST'] as const
}

export function usePostV1DevicesQuery<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['devices:query']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['devices:query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['devices:query']['post']>[0]
      options?: Parameters<(typeof client.v1)['devices:query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DevicesQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['devices:query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['devices:query']['post']>[0]
        options?: Parameters<(typeof client.v1)['devices:query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['devices:query']['post']>[0]
            options?: Parameters<(typeof client.v1)['devices:query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['devices:query'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DevicesReportStateAndNotificationKey() {
  return ['v1', '/v1/devices:reportStateAndNotification', 'POST'] as const
}

export function usePostV1DevicesReportStateAndNotification<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['devices:reportStateAndNotification']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['devices:reportStateAndNotification']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['devices:reportStateAndNotification']['post']>[0]
      options?: Parameters<(typeof client.v1)['devices:reportStateAndNotification']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DevicesReportStateAndNotificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['devices:reportStateAndNotification']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['devices:reportStateAndNotification']['post']>[0]
        options?: Parameters<(typeof client.v1)['devices:reportStateAndNotification']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['devices:reportStateAndNotification']['post']>[0]
            options?: Parameters<
              (typeof client.v1)['devices:reportStateAndNotification']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['devices:reportStateAndNotification'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DevicesRequestSyncKey() {
  return ['v1', '/v1/devices:requestSync', 'POST'] as const
}

export function usePostV1DevicesRequestSync<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['devices:requestSync']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['devices:requestSync']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['devices:requestSync']['post']>[0]
      options?: Parameters<(typeof client.v1)['devices:requestSync']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DevicesRequestSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['devices:requestSync']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['devices:requestSync']['post']>[0]
        options?: Parameters<(typeof client.v1)['devices:requestSync']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['devices:requestSync']['post']>[0]
            options?: Parameters<(typeof client.v1)['devices:requestSync']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['devices:requestSync'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DevicesSyncKey() {
  return ['v1', '/v1/devices:sync', 'POST'] as const
}

export function usePostV1DevicesSync<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['devices:sync']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['devices:sync']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['devices:sync']['post']>[0]
      options?: Parameters<(typeof client.v1)['devices:sync']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DevicesSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['devices:sync']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['devices:sync']['post']>[0]
        options?: Parameters<(typeof client.v1)['devices:sync']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['devices:sync']['post']>[0]
            options?: Parameters<(typeof client.v1)['devices:sync']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['devices:sync'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AgentUserIdKey() {
  return ['v1', '/v1/{agentUserId}', 'DELETE'] as const
}

export function useDeleteV1AgentUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AgentUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
