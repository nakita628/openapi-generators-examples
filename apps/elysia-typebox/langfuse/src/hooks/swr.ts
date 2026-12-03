import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiPublicAnnotationQueuesKey(
  options?: Parameters<(typeof client.api.public)['annotation-queues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/annotation-queues', keyArgs] as const
}

export function useGetApiPublicAnnotationQueues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['annotation-queues']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public)['annotation-queues']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public)['annotation-queues']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicAnnotationQueuesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.public)['annotation-queues']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public['annotation-queues'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicAnnotationQueues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['annotation-queues']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public)['annotation-queues']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public)['annotation-queues']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicAnnotationQueuesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.public)['annotation-queues']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public['annotation-queues'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPublicAnnotationQueuesKey() {
  return ['api', '/api/public/annotation-queues', 'POST'] as const
}

export function usePostApiPublicAnnotationQueues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['annotation-queues']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public)['annotation-queues']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.public)['annotation-queues']['post']>[0]
      options?: Parameters<(typeof client.api.public)['annotation-queues']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPublicAnnotationQueuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.public)['annotation-queues']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.public)['annotation-queues']['post']>[0]
        options?: Parameters<(typeof client.api.public)['annotation-queues']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.public)['annotation-queues']['post']>[0]
            options?: Parameters<(typeof client.api.public)['annotation-queues']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public['annotation-queues'].post(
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

export function getGetApiPublicAnnotationQueuesQueueIdKey(
  params: Parameters<(typeof client.api.public)['annotation-queues']>[0],
) {
  return ['api', '/api/public/annotation-queues/{queueId}', params] as const
}

export function useGetApiPublicAnnotationQueuesQueueId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public)['annotation-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.public)['annotation-queues']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicAnnotationQueuesQueueIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public['annotation-queues'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicAnnotationQueuesQueueId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public)['annotation-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.public)['annotation-queues']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicAnnotationQueuesQueueIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public['annotation-queues'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPublicAnnotationQueuesQueueIdItemsKey(
  params: Parameters<(typeof client.api.public)['annotation-queues']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.public)['annotation-queues']>['items']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/annotation-queues/{queueId}/items', params, keyArgs] as const
}

export function useGetApiPublicAnnotationQueuesQueueIdItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public)['annotation-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.public)['annotation-queues']>['items']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicAnnotationQueuesQueueIdItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public['annotation-queues'](params).items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicAnnotationQueuesQueueIdItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public)['annotation-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.public)['annotation-queues']>['items']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicAnnotationQueuesQueueIdItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public['annotation-queues'](params).items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPublicAnnotationQueuesQueueIdItemsKey() {
  return ['api', '/api/public/annotation-queues/{queueId}/items', 'POST'] as const
}

export function usePostApiPublicAnnotationQueuesQueueIdItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public)['annotation-queues']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.public)['annotation-queues']>['items']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.public)['annotation-queues']>['items']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPublicAnnotationQueuesQueueIdItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.public)['annotation-queues']>['items']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.public)['annotation-queues']>['items']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.api.public)['annotation-queues']>['items']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.public)['annotation-queues']>['items']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public['annotation-queues'](params).items.post(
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

export function getGetApiPublicAnnotationQueuesQueueIdItemsItemIdKey(
  params: Parameters<(typeof client.api.public)['annotation-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>[0],
) {
  return ['api', '/api/public/annotation-queues/{queueId}/items/{itemId}', params, params2] as const
}

export function useGetApiPublicAnnotationQueuesQueueIdItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public)['annotation-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicAnnotationQueuesQueueIdItemsItemIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public['annotation-queues'](params)
          .items(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicAnnotationQueuesQueueIdItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public)['annotation-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicAnnotationQueuesQueueIdItemsItemIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public['annotation-queues'](params)
          .items(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiPublicAnnotationQueuesQueueIdItemsItemIdKey() {
  return ['api', '/api/public/annotation-queues/{queueId}/items/{itemId}', 'DELETE'] as const
}

export function useDeleteApiPublicAnnotationQueuesQueueIdItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public)['annotation-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.public)['annotation-queues']>['items']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPublicAnnotationQueuesQueueIdItemsItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.public)['annotation-queues']>['items']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client.api.public)['annotation-queues']>['items']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.api.public)['annotation-queues']>['items']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public['annotation-queues'](params)
          .items(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiPublicAnnotationQueuesQueueIdItemsItemIdKey() {
  return ['api', '/api/public/annotation-queues/{queueId}/items/{itemId}', 'PATCH'] as const
}

export function usePatchApiPublicAnnotationQueuesQueueIdItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public)['annotation-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.public)['annotation-queues']>['items']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiPublicAnnotationQueuesQueueIdItemsItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.public)['annotation-queues']>['items']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client.api.public)['annotation-queues']>['items']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.api.public)['annotation-queues']>['items']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public['annotation-queues'](params)
          .items(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiPublicAnnotationQueuesQueueIdAssignmentsKey() {
  return ['api', '/api/public/annotation-queues/{queueId}/assignments', 'POST'] as const
}

export function usePostApiPublicAnnotationQueuesQueueIdAssignments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public)['annotation-queues']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPublicAnnotationQueuesQueueIdAssignmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public['annotation-queues'](
          params,
        ).assignments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiPublicAnnotationQueuesQueueIdAssignmentsKey() {
  return ['api', '/api/public/annotation-queues/{queueId}/assignments', 'DELETE'] as const
}

export function useDeleteApiPublicAnnotationQueuesQueueIdAssignments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public)['annotation-queues']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPublicAnnotationQueuesQueueIdAssignmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public['annotation-queues'](
          params,
        ).assignments.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicIntegrationsBlobStorageKey() {
  return ['api', '/api/public/integrations/blob-storage'] as const
}

export function useGetApiPublicIntegrationsBlobStorage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.integrations)['blob-storage']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public.integrations)['blob-storage']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public.integrations)['blob-storage']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicIntegrationsBlobStorageKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.public.integrations)['blob-storage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public.integrations['blob-storage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicIntegrationsBlobStorage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.integrations)['blob-storage']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public.integrations)['blob-storage']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public.integrations)['blob-storage']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicIntegrationsBlobStorageKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.public.integrations)['blob-storage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public.integrations['blob-storage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiPublicIntegrationsBlobStorageKey() {
  return ['api', '/api/public/integrations/blob-storage', 'PUT'] as const
}

export function usePutApiPublicIntegrationsBlobStorage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.integrations)['blob-storage']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public.integrations)['blob-storage']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.public.integrations)['blob-storage']['put']>[0]
      options?: Parameters<(typeof client.api.public.integrations)['blob-storage']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiPublicIntegrationsBlobStorageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.public.integrations)['blob-storage']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.public.integrations)['blob-storage']['put']>[0]
        options?: Parameters<(typeof client.api.public.integrations)['blob-storage']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.public.integrations)['blob-storage']['put']>[0]
            options?: Parameters<(typeof client.api.public.integrations)['blob-storage']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.integrations['blob-storage'].put(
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

export function getGetApiPublicIntegrationsBlobStorageIdKey(
  params: Parameters<(typeof client.api.public.integrations)['blob-storage']>[0],
) {
  return ['api', '/api/public/integrations/blob-storage/{id}', params] as const
}

export function useGetApiPublicIntegrationsBlobStorageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.integrations)['blob-storage']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public.integrations)['blob-storage']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.public.integrations)['blob-storage']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.public.integrations)['blob-storage']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicIntegrationsBlobStorageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.public.integrations)['blob-storage']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public.integrations['blob-storage'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicIntegrationsBlobStorageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.integrations)['blob-storage']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public.integrations)['blob-storage']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.public.integrations)['blob-storage']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.public.integrations)['blob-storage']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicIntegrationsBlobStorageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.public.integrations)['blob-storage']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public.integrations['blob-storage'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiPublicIntegrationsBlobStorageIdKey() {
  return ['api', '/api/public/integrations/blob-storage/{id}', 'DELETE'] as const
}

export function useDeleteApiPublicIntegrationsBlobStorageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.integrations)['blob-storage']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public.integrations)['blob-storage']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.public.integrations)['blob-storage']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.public.integrations)['blob-storage']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.public.integrations)['blob-storage']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPublicIntegrationsBlobStorageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.public.integrations)['blob-storage']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.public.integrations)['blob-storage']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.public.integrations)['blob-storage']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.api.public.integrations)['blob-storage']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.public.integrations)['blob-storage']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.integrations['blob-storage'](params).delete(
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

export function getGetApiPublicCommentsKey(
  options?: Parameters<typeof client.api.public.comments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/comments', keyArgs] as const
}

export function useGetApiPublicComments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.comments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.comments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.comments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicCommentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.public.comments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicComments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.comments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.comments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.comments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicCommentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.public.comments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPublicCommentsKey() {
  return ['api', '/api/public/comments', 'POST'] as const
}

export function usePostApiPublicComments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.comments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.comments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.public.comments.post>[0]
      options?: Parameters<typeof client.api.public.comments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPublicCommentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.public.comments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.public.comments.post>[0]
        options?: Parameters<typeof client.api.public.comments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.public.comments.post>[0]
            options?: Parameters<typeof client.api.public.comments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.comments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicCommentsCommentIdKey(
  params: Parameters<typeof client.api.public.comments>[0],
) {
  return ['api', '/api/public/comments/{commentId}', params] as const
}

export function useGetApiPublicCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.comments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.comments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.comments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.comments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicCommentsCommentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.comments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.comments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.comments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.comments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.comments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.comments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicCommentsCommentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.comments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.comments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPublicDatasetItemsKey(
  options?: Parameters<(typeof client.api.public)['dataset-items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/dataset-items', keyArgs] as const
}

export function useGetApiPublicDatasetItems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['dataset-items']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public)['dataset-items']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public)['dataset-items']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicDatasetItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.public)['dataset-items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public['dataset-items'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicDatasetItems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['dataset-items']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public)['dataset-items']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public)['dataset-items']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicDatasetItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.public)['dataset-items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public['dataset-items'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPublicDatasetItemsKey() {
  return ['api', '/api/public/dataset-items', 'POST'] as const
}

export function usePostApiPublicDatasetItems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['dataset-items']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public)['dataset-items']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.public)['dataset-items']['post']>[0]
      options?: Parameters<(typeof client.api.public)['dataset-items']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPublicDatasetItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.public)['dataset-items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.public)['dataset-items']['post']>[0]
        options?: Parameters<(typeof client.api.public)['dataset-items']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.public)['dataset-items']['post']>[0]
            options?: Parameters<(typeof client.api.public)['dataset-items']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public['dataset-items'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicDatasetItemsIdKey(
  params: Parameters<(typeof client.api.public)['dataset-items']>[0],
) {
  return ['api', '/api/public/dataset-items/{id}', params] as const
}

export function useGetApiPublicDatasetItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.public)['dataset-items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public)['dataset-items']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public)['dataset-items']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.public)['dataset-items']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicDatasetItemsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public)['dataset-items']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public['dataset-items'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicDatasetItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.public)['dataset-items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public)['dataset-items']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public)['dataset-items']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.public)['dataset-items']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicDatasetItemsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public)['dataset-items']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public['dataset-items'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiPublicDatasetItemsIdKey() {
  return ['api', '/api/public/dataset-items/{id}', 'DELETE'] as const
}

export function useDeleteApiPublicDatasetItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.public)['dataset-items']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public)['dataset-items']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public)['dataset-items']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.public)['dataset-items']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api.public)['dataset-items']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPublicDatasetItemsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public)['dataset-items']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.public)['dataset-items']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api.public)['dataset-items']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api.public)['dataset-items']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api.public)['dataset-items']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public['dataset-items'](params).delete(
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

export function getGetApiPublicV2DatasetsKey(
  options?: Parameters<typeof client.api.public.v2.datasets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/v2/datasets', keyArgs] as const
}

export function useGetApiPublicV2Datasets<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v2.datasets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.v2.datasets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.v2.datasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV2DatasetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.public.v2.datasets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.v2.datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicV2Datasets<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v2.datasets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.v2.datasets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.v2.datasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV2DatasetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.public.v2.datasets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.v2.datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPublicV2DatasetsKey() {
  return ['api', '/api/public/v2/datasets', 'POST'] as const
}

export function usePostApiPublicV2Datasets<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v2.datasets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.v2.datasets.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.public.v2.datasets.post>[0]
      options?: Parameters<typeof client.api.public.v2.datasets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPublicV2DatasetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.public.v2.datasets.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.public.v2.datasets.post>[0]
        options?: Parameters<typeof client.api.public.v2.datasets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.public.v2.datasets.post>[0]
            options?: Parameters<typeof client.api.public.v2.datasets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.v2.datasets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicV2DatasetsDatasetNameKey(
  params: Parameters<typeof client.api.public.v2.datasets>[0],
) {
  return ['api', '/api/public/v2/datasets/{datasetName}', params] as const
}

export function useGetApiPublicV2DatasetsDatasetName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.v2.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.v2.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.v2.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.v2.datasets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV2DatasetsDatasetNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.v2.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.v2.datasets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicV2DatasetsDatasetName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.v2.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.v2.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.v2.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.v2.datasets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV2DatasetsDatasetNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.v2.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.v2.datasets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPublicV2EvaluationRulesKey(
  options?: Parameters<(typeof client.api.public.v2)['evaluation-rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/v2/evaluation-rules', keyArgs] as const
}

export function useGetApiPublicV2EvaluationRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.v2)['evaluation-rules']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public.v2)['evaluation-rules']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public.v2)['evaluation-rules']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV2EvaluationRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.public.v2)['evaluation-rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.v2['evaluation-rules'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicV2EvaluationRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.v2)['evaluation-rules']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public.v2)['evaluation-rules']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public.v2)['evaluation-rules']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV2EvaluationRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.public.v2)['evaluation-rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.v2['evaluation-rules'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPublicV2EvaluationRulesKey() {
  return ['api', '/api/public/v2/evaluation-rules', 'POST'] as const
}

export function usePostApiPublicV2EvaluationRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.v2)['evaluation-rules']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public.v2)['evaluation-rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.public.v2)['evaluation-rules']['post']>[0]
      options?: Parameters<(typeof client.api.public.v2)['evaluation-rules']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPublicV2EvaluationRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.public.v2)['evaluation-rules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.public.v2)['evaluation-rules']['post']>[0]
        options?: Parameters<(typeof client.api.public.v2)['evaluation-rules']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.public.v2)['evaluation-rules']['post']>[0]
            options?: Parameters<(typeof client.api.public.v2)['evaluation-rules']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.v2['evaluation-rules'].post(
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

export function getGetApiPublicV2EvaluationRulesEvaluationRuleIdKey(
  params: Parameters<(typeof client.api.public.v2)['evaluation-rules']>[0],
) {
  return ['api', '/api/public/v2/evaluation-rules/{evaluationRuleId}', params] as const
}

export function useGetApiPublicV2EvaluationRulesEvaluationRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public.v2)['evaluation-rules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV2EvaluationRulesEvaluationRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public.v2['evaluation-rules'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicV2EvaluationRulesEvaluationRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public.v2)['evaluation-rules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV2EvaluationRulesEvaluationRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public.v2['evaluation-rules'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiPublicV2EvaluationRulesEvaluationRuleIdKey() {
  return ['api', '/api/public/v2/evaluation-rules/{evaluationRuleId}', 'DELETE'] as const
}

export function useDeleteApiPublicV2EvaluationRulesEvaluationRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public.v2)['evaluation-rules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPublicV2EvaluationRulesEvaluationRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.v2['evaluation-rules'](params).delete(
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

export function getPatchApiPublicV2EvaluationRulesEvaluationRuleIdKey() {
  return ['api', '/api/public/v2/evaluation-rules/{evaluationRuleId}', 'PATCH'] as const
}

export function usePatchApiPublicV2EvaluationRulesEvaluationRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public.v2)['evaluation-rules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiPublicV2EvaluationRulesEvaluationRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.v2['evaluation-rules'](params).patch(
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

export function getGetApiPublicV2EvaluatorsKey(
  options?: Parameters<typeof client.api.public.v2.evaluators.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/v2/evaluators', keyArgs] as const
}

export function useGetApiPublicV2Evaluators<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v2.evaluators.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.v2.evaluators.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.v2.evaluators.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV2EvaluatorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.public.v2.evaluators.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.v2.evaluators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicV2Evaluators<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v2.evaluators.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.v2.evaluators.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.v2.evaluators.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV2EvaluatorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.public.v2.evaluators.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.v2.evaluators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPublicV2EvaluatorsKey() {
  return ['api', '/api/public/v2/evaluators', 'POST'] as const
}

export function usePostApiPublicV2Evaluators<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v2.evaluators.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.v2.evaluators.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.public.v2.evaluators.post>[0]
      options?: Parameters<typeof client.api.public.v2.evaluators.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPublicV2EvaluatorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.public.v2.evaluators.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.public.v2.evaluators.post>[0]
        options?: Parameters<typeof client.api.public.v2.evaluators.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.public.v2.evaluators.post>[0]
            options?: Parameters<typeof client.api.public.v2.evaluators.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.v2.evaluators.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicV2EvaluatorsEvaluatorIdKey(
  params: Parameters<typeof client.api.public.v2.evaluators>[0],
) {
  return ['api', '/api/public/v2/evaluators/{evaluatorId}', params] as const
}

export function useGetApiPublicV2EvaluatorsEvaluatorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.v2.evaluators>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV2EvaluatorsEvaluatorIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.v2.evaluators(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicV2EvaluatorsEvaluatorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.v2.evaluators>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV2EvaluatorsEvaluatorIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.v2.evaluators(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiPublicV2EvaluatorsEvaluatorIdKey() {
  return ['api', '/api/public/v2/evaluators/{evaluatorId}', 'DELETE'] as const
}

export function useDeleteApiPublicV2EvaluatorsEvaluatorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.v2.evaluators>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPublicV2EvaluatorsEvaluatorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.v2
          .evaluators(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiPublicV2EvaluatorsEvaluatorIdKey() {
  return ['api', '/api/public/v2/evaluators/{evaluatorId}', 'PATCH'] as const
}

export function usePatchApiPublicV2EvaluatorsEvaluatorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.v2.evaluators>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiPublicV2EvaluatorsEvaluatorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.v2
          .evaluators(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicV2EvaluatorsEvaluatorIdVersionsKey(
  params: Parameters<typeof client.api.public.v2.evaluators>[0],
  options?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/v2/evaluators/{evaluatorId}/versions', params, keyArgs] as const
}

export function useGetApiPublicV2EvaluatorsEvaluatorIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.v2.evaluators>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV2EvaluatorsEvaluatorIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.v2
          .evaluators(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicV2EvaluatorsEvaluatorIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.v2.evaluators>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV2EvaluatorsEvaluatorIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.v2
          .evaluators(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPublicExperimentsKey(
  options: Parameters<typeof client.api.public.experiments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/experiments', keyArgs] as const
}

export function useGetApiPublicExperiments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.experiments.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.experiments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.public.experiments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicExperimentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.public.experiments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.experiments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicExperiments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.experiments.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.experiments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.public.experiments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicExperimentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.public.experiments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.experiments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPublicExperimentItemsKey(
  options: Parameters<(typeof client.api.public)['experiment-items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/experiment-items', keyArgs] as const
}

export function useGetApiPublicExperimentItems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['experiment-items']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public)['experiment-items']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.public)['experiment-items']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicExperimentItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.public)['experiment-items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public['experiment-items'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicExperimentItems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['experiment-items']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public)['experiment-items']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.public)['experiment-items']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicExperimentItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.public)['experiment-items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public['experiment-items'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPublicFeedbackKey() {
  return ['api', '/api/public/feedback', 'POST'] as const
}

export function usePostApiPublicFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.feedback.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.feedback.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.public.feedback.post>[0]
      options?: Parameters<typeof client.api.public.feedback.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPublicFeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.public.feedback.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.public.feedback.post>[0]
        options?: Parameters<typeof client.api.public.feedback.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.public.feedback.post>[0]
            options?: Parameters<typeof client.api.public.feedback.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.feedback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicHealthKey() {
  return ['api', '/api/public/health'] as const
}

export function useGetApiPublicHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPublicHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.public.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPublicHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.public.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPublicLlmConnectionsKey(
  options?: Parameters<(typeof client.api.public)['llm-connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/llm-connections', keyArgs] as const
}

export function useGetApiPublicLlmConnections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['llm-connections']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public)['llm-connections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public)['llm-connections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicLlmConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.public)['llm-connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public['llm-connections'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicLlmConnections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['llm-connections']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public)['llm-connections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public)['llm-connections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicLlmConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.public)['llm-connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public['llm-connections'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiPublicLlmConnectionsKey() {
  return ['api', '/api/public/llm-connections', 'PUT'] as const
}

export function usePutApiPublicLlmConnections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['llm-connections']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public)['llm-connections']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.public)['llm-connections']['put']>[0]
      options?: Parameters<(typeof client.api.public)['llm-connections']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiPublicLlmConnectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.public)['llm-connections']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.public)['llm-connections']['put']>[0]
        options?: Parameters<(typeof client.api.public)['llm-connections']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.public)['llm-connections']['put']>[0]
            options?: Parameters<(typeof client.api.public)['llm-connections']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public['llm-connections'].put(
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

export function getDeleteApiPublicLlmConnectionsIdKey() {
  return ['api', '/api/public/llm-connections/{id}', 'DELETE'] as const
}

export function useDeleteApiPublicLlmConnectionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public)['llm-connections']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public)['llm-connections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public)['llm-connections']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.public)['llm-connections']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api.public)['llm-connections']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPublicLlmConnectionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public)['llm-connections']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.public)['llm-connections']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api.public)['llm-connections']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.api.public)['llm-connections']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.public)['llm-connections']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public['llm-connections'](params).delete(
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

export function getGetApiPublicOrganizationsLlmConnectionsKey(
  options?: Parameters<(typeof client.api.public.organizations)['llm-connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/organizations/llm-connections', keyArgs] as const
}

export function useGetApiPublicOrganizationsLlmConnections<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.public.organizations)['llm-connections']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public.organizations)['llm-connections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public.organizations)['llm-connections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicOrganizationsLlmConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.public.organizations)['llm-connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public.organizations['llm-connections'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicOrganizationsLlmConnections<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.public.organizations)['llm-connections']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public.organizations)['llm-connections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public.organizations)['llm-connections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicOrganizationsLlmConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.public.organizations)['llm-connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public.organizations['llm-connections'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiPublicOrganizationsLlmConnectionsKey() {
  return ['api', '/api/public/organizations/llm-connections', 'PUT'] as const
}

export function usePutApiPublicOrganizationsLlmConnections<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.public.organizations)['llm-connections']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public.organizations)['llm-connections']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.public.organizations)['llm-connections']['put']>[0]
      options?: Parameters<(typeof client.api.public.organizations)['llm-connections']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiPublicOrganizationsLlmConnectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.public.organizations)['llm-connections']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.public.organizations)['llm-connections']['put']>[0]
        options?: Parameters<(typeof client.api.public.organizations)['llm-connections']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.public.organizations)['llm-connections']['put']>[0]
            options?: Parameters<
              (typeof client.api.public.organizations)['llm-connections']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.organizations['llm-connections'].put(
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

export function getDeleteApiPublicOrganizationsLlmConnectionsIdKey() {
  return ['api', '/api/public/organizations/llm-connections/{id}', 'DELETE'] as const
}

export function useDeleteApiPublicOrganizationsLlmConnectionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.organizations)['llm-connections']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public.organizations)['llm-connections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.public.organizations)['llm-connections']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.public.organizations)['llm-connections']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.public.organizations)['llm-connections']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPublicOrganizationsLlmConnectionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.public.organizations)['llm-connections']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.public.organizations)['llm-connections']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.public.organizations)['llm-connections']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.api.public.organizations)['llm-connections']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.public.organizations)['llm-connections']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.organizations['llm-connections'](
          params,
        ).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicMediaMediaIdKey(
  params: Parameters<typeof client.api.public.media>[0],
) {
  return ['api', '/api/public/media/{mediaId}', params] as const
}

export function useGetApiPublicMediaMediaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.media>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.media>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.media>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.media>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicMediaMediaIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.media>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.media(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicMediaMediaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.media>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.media>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.media>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.media>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicMediaMediaIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.media>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.media(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiPublicMediaMediaIdKey() {
  return ['api', '/api/public/media/{mediaId}', 'PATCH'] as const
}

export function usePatchApiPublicMediaMediaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.media>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.media>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.media>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.public.media>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.media>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiPublicMediaMediaIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.media>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.public.media>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.media>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.public.media>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.public.media>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.media(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiPublicMediaKey() {
  return ['api', '/api/public/media', 'POST'] as const
}

export function usePostApiPublicMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.media.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.media.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.public.media.post>[0]
      options?: Parameters<typeof client.api.public.media.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPublicMediaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.public.media.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.public.media.post>[0]
        options?: Parameters<typeof client.api.public.media.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.public.media.post>[0]
            options?: Parameters<typeof client.api.public.media.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.media.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicV2MetricsKey(
  options: Parameters<typeof client.api.public.v2.metrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/v2/metrics', keyArgs] as const
}

export function useGetApiPublicV2Metrics<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v2.metrics.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.v2.metrics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.public.v2.metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV2MetricsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.public.v2.metrics.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.v2.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicV2Metrics<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v2.metrics.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.v2.metrics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.public.v2.metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV2MetricsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.public.v2.metrics.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.v2.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPublicModelsKey(
  options?: Parameters<typeof client.api.public.models.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/models', keyArgs] as const
}

export function useGetApiPublicModels<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.models.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.models.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.models.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicModelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.public.models.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicModels<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.models.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.models.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.models.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicModelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.public.models.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPublicModelsKey() {
  return ['api', '/api/public/models', 'POST'] as const
}

export function usePostApiPublicModels<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.models.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.models.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.public.models.post>[0]
      options?: Parameters<typeof client.api.public.models.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPublicModelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.public.models.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.public.models.post>[0]
        options?: Parameters<typeof client.api.public.models.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.public.models.post>[0]
            options?: Parameters<typeof client.api.public.models.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.models.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicModelsIdKey(params: Parameters<typeof client.api.public.models>[0]) {
  return ['api', '/api/public/models/{id}', params] as const
}

export function useGetApiPublicModelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.models>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.models>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicModelsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.models>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.models(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicModelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.models>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.models>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicModelsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.models>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.models(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiPublicModelsIdKey() {
  return ['api', '/api/public/models/{id}', 'PUT'] as const
}

export function usePutApiPublicModelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.models>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.models>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.models>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.public.models>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.models>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiPublicModelsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.models>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.public.models>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.models>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.public.models>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.public.models>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.models(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiPublicModelsIdKey() {
  return ['api', '/api/public/models/{id}', 'DELETE'] as const
}

export function useDeleteApiPublicModelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.models>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.models>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.models>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.public.models>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.models>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPublicModelsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.models>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.public.models>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.models>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.public.models>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.public.models>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.models(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicV2ObservationsKey(
  options?: Parameters<typeof client.api.public.v2.observations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/v2/observations', keyArgs] as const
}

export function useGetApiPublicV2Observations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.v2.observations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.v2.observations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.v2.observations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV2ObservationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.public.v2.observations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.v2.observations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicV2Observations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.v2.observations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.v2.observations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.v2.observations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV2ObservationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.public.v2.observations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.v2.observations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPublicOtelV1TracesKey() {
  return ['api', '/api/public/otel/v1/traces', 'POST'] as const
}

export function usePostApiPublicOtelV1Traces<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.otel.v1.traces.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.otel.v1.traces.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.public.otel.v1.traces.post>[0]
      options?: Parameters<typeof client.api.public.otel.v1.traces.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPublicOtelV1TracesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.public.otel.v1.traces.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.public.otel.v1.traces.post>[0]
        options?: Parameters<typeof client.api.public.otel.v1.traces.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.public.otel.v1.traces.post>[0]
            options?: Parameters<typeof client.api.public.otel.v1.traces.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.otel.v1.traces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicOrganizationsModelsKey(
  options?: Parameters<typeof client.api.public.organizations.models.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/organizations/models', keyArgs] as const
}

export function useGetApiPublicOrganizationsModels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.organizations.models.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.organizations.models.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.organizations.models.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicOrganizationsModelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.public.organizations.models.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.organizations.models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicOrganizationsModels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.organizations.models.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.organizations.models.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.organizations.models.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicOrganizationsModelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.public.organizations.models.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.organizations.models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiPublicOrganizationsModelsKey() {
  return ['api', '/api/public/organizations/models', 'PUT'] as const
}

export function usePutApiPublicOrganizationsModels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.organizations.models.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.organizations.models.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.public.organizations.models.put>[0]
      options?: Parameters<typeof client.api.public.organizations.models.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiPublicOrganizationsModelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.public.organizations.models.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.public.organizations.models.put>[0]
        options?: Parameters<typeof client.api.public.organizations.models.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.public.organizations.models.put>[0]
            options?: Parameters<typeof client.api.public.organizations.models.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.organizations.models.put(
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

export function getGetApiPublicOrganizationsModelsIdKey(
  params: Parameters<typeof client.api.public.organizations.models>[0],
) {
  return ['api', '/api/public/organizations/models/{id}', params] as const
}

export function useGetApiPublicOrganizationsModelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.organizations.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.organizations.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.organizations.models>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.organizations.models>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicOrganizationsModelsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.organizations.models>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.organizations
          .models(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicOrganizationsModelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.organizations.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.organizations.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.organizations.models>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.organizations.models>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicOrganizationsModelsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.organizations.models>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.organizations
          .models(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiPublicOrganizationsModelsIdKey() {
  return ['api', '/api/public/organizations/models/{id}', 'DELETE'] as const
}

export function useDeleteApiPublicOrganizationsModelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.public.organizations.models>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.organizations.models>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.organizations.models>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.public.organizations.models>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.organizations.models>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPublicOrganizationsModelsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.organizations.models>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.public.organizations.models>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.organizations.models>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.api.public.organizations.models>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.public.organizations.models>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.organizations
          .models(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicOrganizationsMembershipsKey() {
  return ['api', '/api/public/organizations/memberships'] as const
}

export function useGetApiPublicOrganizationsMemberships<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.organizations.memberships.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.organizations.memberships.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.organizations.memberships.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicOrganizationsMembershipsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.public.organizations.memberships.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.organizations.memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicOrganizationsMemberships<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.organizations.memberships.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.organizations.memberships.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.organizations.memberships.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicOrganizationsMembershipsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.public.organizations.memberships.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.organizations.memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiPublicOrganizationsMembershipsKey() {
  return ['api', '/api/public/organizations/memberships', 'PUT'] as const
}

export function usePutApiPublicOrganizationsMemberships<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.organizations.memberships.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.organizations.memberships.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.public.organizations.memberships.put>[0]
      options?: Parameters<typeof client.api.public.organizations.memberships.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiPublicOrganizationsMembershipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.public.organizations.memberships.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.public.organizations.memberships.put>[0]
        options?: Parameters<typeof client.api.public.organizations.memberships.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.public.organizations.memberships.put>[0]
            options?: Parameters<typeof client.api.public.organizations.memberships.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.organizations.memberships.put(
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

export function getDeleteApiPublicOrganizationsMembershipsKey() {
  return ['api', '/api/public/organizations/memberships', 'DELETE'] as const
}

export function useDeleteApiPublicOrganizationsMemberships<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.organizations.memberships.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.organizations.memberships.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.public.organizations.memberships.delete>[0]
      options?: Parameters<typeof client.api.public.organizations.memberships.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPublicOrganizationsMembershipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.public.organizations.memberships.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.public.organizations.memberships.delete>[0]
        options?: Parameters<typeof client.api.public.organizations.memberships.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.public.organizations.memberships.delete>[0]
            options?: Parameters<typeof client.api.public.organizations.memberships.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.organizations.memberships.delete(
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

export function getGetApiPublicProjectsProjectIdMembershipsKey(
  params: Parameters<typeof client.api.public.projects>[0],
) {
  return ['api', '/api/public/projects/{projectId}/memberships', params] as const
}

export function useGetApiPublicProjectsProjectIdMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.public.projects>['memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.projects>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicProjectsProjectIdMembershipsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public
          .projects(params)
          .memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicProjectsProjectIdMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.public.projects>['memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.projects>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicProjectsProjectIdMembershipsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public
          .projects(params)
          .memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiPublicProjectsProjectIdMembershipsKey() {
  return ['api', '/api/public/projects/{projectId}/memberships', 'PUT'] as const
}

export function usePutApiPublicProjectsProjectIdMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.public.projects>['memberships']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['memberships']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.public.projects>['memberships']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.projects>['memberships']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiPublicProjectsProjectIdMembershipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['memberships']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.public.projects>['memberships']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.projects>['memberships']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.public.projects>['memberships']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.public.projects>['memberships']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public
          .projects(params)
          .memberships.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiPublicProjectsProjectIdMembershipsKey() {
  return ['api', '/api/public/projects/{projectId}/memberships', 'DELETE'] as const
}

export function useDeleteApiPublicProjectsProjectIdMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.public.projects>['memberships']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['memberships']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.public.projects>['memberships']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.public.projects>['memberships']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPublicProjectsProjectIdMembershipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['memberships']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.public.projects>['memberships']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.public.projects>['memberships']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.public.projects>['memberships']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.public.projects>['memberships']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public
          .projects(params)
          .memberships.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicOrganizationsProjectsKey() {
  return ['api', '/api/public/organizations/projects'] as const
}

export function useGetApiPublicOrganizationsProjects<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.organizations.projects.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.organizations.projects.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.organizations.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicOrganizationsProjectsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.public.organizations.projects.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.organizations.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicOrganizationsProjects<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.organizations.projects.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.organizations.projects.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.organizations.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicOrganizationsProjectsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.public.organizations.projects.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.organizations.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPublicOrganizationsApiKeysKey() {
  return ['api', '/api/public/organizations/apiKeys'] as const
}

export function useGetApiPublicOrganizationsApiKeys<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.organizations.apiKeys.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.organizations.apiKeys.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.organizations.apiKeys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicOrganizationsApiKeysKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.public.organizations.apiKeys.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.organizations.apiKeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicOrganizationsApiKeys<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.organizations.apiKeys.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.organizations.apiKeys.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.organizations.apiKeys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicOrganizationsApiKeysKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.public.organizations.apiKeys.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.organizations.apiKeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPublicProjectsKey() {
  return ['api', '/api/public/projects'] as const
}

export function useGetApiPublicProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.projects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.projects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPublicProjectsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.public.projects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.projects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.projects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPublicProjectsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.public.projects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPublicProjectsKey() {
  return ['api', '/api/public/projects', 'POST'] as const
}

export function usePostApiPublicProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.projects.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.projects.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.public.projects.post>[0]
      options?: Parameters<typeof client.api.public.projects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPublicProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.public.projects.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.public.projects.post>[0]
        options?: Parameters<typeof client.api.public.projects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.public.projects.post>[0]
            options?: Parameters<typeof client.api.public.projects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.projects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiPublicProjectsProjectIdKey() {
  return ['api', '/api/public/projects/{projectId}', 'PUT'] as const
}

export function usePutApiPublicProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.public.projects>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.projects>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiPublicProjectsProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.public.projects>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.projects>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.public.projects>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.public.projects>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.projects(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiPublicProjectsProjectIdKey() {
  return ['api', '/api/public/projects/{projectId}', 'DELETE'] as const
}

export function useDeleteApiPublicProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.public.projects>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.projects>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPublicProjectsProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.public.projects>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.projects>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.public.projects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.public.projects>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public
          .projects(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicProjectsProjectIdApiKeysKey(
  params: Parameters<typeof client.api.public.projects>[0],
) {
  return ['api', '/api/public/projects/{projectId}/apiKeys', params] as const
}

export function useGetApiPublicProjectsProjectIdApiKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.projects>['apiKeys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicProjectsProjectIdApiKeysKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.projects(params).apiKeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicProjectsProjectIdApiKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.projects>['apiKeys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicProjectsProjectIdApiKeysKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.projects(params).apiKeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPublicProjectsProjectIdApiKeysKey() {
  return ['api', '/api/public/projects/{projectId}/apiKeys', 'POST'] as const
}

export function usePostApiPublicProjectsProjectIdApiKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.public.projects>['apiKeys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.projects>['apiKeys']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPublicProjectsProjectIdApiKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.public.projects>['apiKeys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.projects>['apiKeys']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.public.projects>['apiKeys']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.public.projects>['apiKeys']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public
          .projects(params)
          .apiKeys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiPublicProjectsProjectIdApiKeysApiKeyIdKey() {
  return ['api', '/api/public/projects/{projectId}/apiKeys/{apiKeyId}', 'DELETE'] as const
}

export function useDeleteApiPublicProjectsProjectIdApiKeysApiKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.public.projects>['apiKeys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPublicProjectsProjectIdApiKeysApiKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public
          .projects(params)
          .apiKeys(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiPublicV2PromptsNameVersionsVersionKey() {
  return ['api', '/api/public/v2/prompts/{name}/versions/{version}', 'PATCH'] as const
}

export function usePatchApiPublicV2PromptsNameVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.public.v2.prompts>['versions']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.v2.prompts>[0],
  params2: Parameters<ReturnType<typeof client.api.public.v2.prompts>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.public.v2.prompts>['versions']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.public.v2.prompts>['versions']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.public.v2.prompts>['versions']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiPublicV2PromptsNameVersionsVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.public.v2.prompts>['versions']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.public.v2.prompts>['versions']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.public.v2.prompts>['versions']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.public.v2.prompts>['versions']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.public.v2.prompts>['versions']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.v2
          .prompts(params)
          .versions(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicV2PromptsPromptNameKey(
  params: Parameters<typeof client.api.public.v2.prompts>[0],
  options?: Parameters<ReturnType<typeof client.api.public.v2.prompts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/v2/prompts/{promptName}', params, keyArgs] as const
}

export function useGetApiPublicV2PromptsPromptName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.v2.prompts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.v2.prompts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.v2.prompts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.v2.prompts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV2PromptsPromptNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.v2.prompts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.v2.prompts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicV2PromptsPromptName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.v2.prompts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.v2.prompts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.v2.prompts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.v2.prompts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV2PromptsPromptNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.v2.prompts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.v2.prompts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiPublicV2PromptsPromptNameKey() {
  return ['api', '/api/public/v2/prompts/{promptName}', 'DELETE'] as const
}

export function useDeleteApiPublicV2PromptsPromptName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.v2.prompts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.v2.prompts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.v2.prompts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.public.v2.prompts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.v2.prompts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPublicV2PromptsPromptNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.v2.prompts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.public.v2.prompts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.v2.prompts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.public.v2.prompts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.public.v2.prompts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.v2
          .prompts(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicV3PromptsKey(
  options?: Parameters<typeof client.api.public.v3.prompts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/v3/prompts', keyArgs] as const
}

export function useGetApiPublicV3Prompts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v3.prompts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.v3.prompts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.v3.prompts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV3PromptsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.public.v3.prompts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.v3.prompts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicV3Prompts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v3.prompts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.v3.prompts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.v3.prompts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV3PromptsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.public.v3.prompts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.v3.prompts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPublicV2PromptsKey(
  options?: Parameters<typeof client.api.public.v2.prompts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/v2/prompts', keyArgs] as const
}

export function useGetApiPublicV2Prompts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v2.prompts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.v2.prompts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.v2.prompts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV2PromptsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.public.v2.prompts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.v2.prompts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicV2Prompts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v2.prompts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.v2.prompts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.v2.prompts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV2PromptsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.public.v2.prompts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.v2.prompts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPublicV2PromptsKey() {
  return ['api', '/api/public/v2/prompts', 'POST'] as const
}

export function usePostApiPublicV2Prompts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v2.prompts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.v2.prompts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.public.v2.prompts.post>[0]
      options?: Parameters<typeof client.api.public.v2.prompts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPublicV2PromptsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.public.v2.prompts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.public.v2.prompts.post>[0]
        options?: Parameters<typeof client.api.public.v2.prompts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.public.v2.prompts.post>[0]
            options?: Parameters<typeof client.api.public.v2.prompts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.v2.prompts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicScimServiceProviderConfigKey() {
  return ['api', '/api/public/scim/ServiceProviderConfig'] as const
}

export function useGetApiPublicScimServiceProviderConfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.scim.ServiceProviderConfig.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.scim.ServiceProviderConfig.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.scim.ServiceProviderConfig.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicScimServiceProviderConfigKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.public.scim.ServiceProviderConfig.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public.scim.ServiceProviderConfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicScimServiceProviderConfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.scim.ServiceProviderConfig.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.scim.ServiceProviderConfig.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.scim.ServiceProviderConfig.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicScimServiceProviderConfigKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.public.scim.ServiceProviderConfig.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public.scim.ServiceProviderConfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPublicScimResourceTypesKey() {
  return ['api', '/api/public/scim/ResourceTypes'] as const
}

export function useGetApiPublicScimResourceTypes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.scim.ResourceTypes.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.scim.ResourceTypes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.scim.ResourceTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicScimResourceTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.public.scim.ResourceTypes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.scim.ResourceTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicScimResourceTypes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.scim.ResourceTypes.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.scim.ResourceTypes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.scim.ResourceTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicScimResourceTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.public.scim.ResourceTypes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.scim.ResourceTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPublicScimSchemasKey() {
  return ['api', '/api/public/scim/Schemas'] as const
}

export function useGetApiPublicScimSchemas<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.scim.Schemas.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.scim.Schemas.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.scim.Schemas.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicScimSchemasKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.public.scim.Schemas.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.scim.Schemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicScimSchemas<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.scim.Schemas.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.scim.Schemas.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.scim.Schemas.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicScimSchemasKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.public.scim.Schemas.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.scim.Schemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPublicScimUsersKey(
  options?: Parameters<typeof client.api.public.scim.Users.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/scim/Users', keyArgs] as const
}

export function useGetApiPublicScimUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.scim.Users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.scim.Users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.scim.Users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicScimUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.public.scim.Users.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.scim.Users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicScimUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.scim.Users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.scim.Users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.scim.Users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicScimUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.public.scim.Users.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.scim.Users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPublicScimUsersKey() {
  return ['api', '/api/public/scim/Users', 'POST'] as const
}

export function usePostApiPublicScimUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.scim.Users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.scim.Users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.public.scim.Users.post>[0]
      options?: Parameters<typeof client.api.public.scim.Users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPublicScimUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.public.scim.Users.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.public.scim.Users.post>[0]
        options?: Parameters<typeof client.api.public.scim.Users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.public.scim.Users.post>[0]
            options?: Parameters<typeof client.api.public.scim.Users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.scim.Users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicScimUsersUserIdKey(
  params: Parameters<typeof client.api.public.scim.Users>[0],
) {
  return ['api', '/api/public/scim/Users/{userId}', params] as const
}

export function useGetApiPublicScimUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.scim.Users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.scim.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.scim.Users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.scim.Users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicScimUsersUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.scim.Users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.scim.Users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicScimUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.scim.Users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.scim.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.scim.Users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.scim.Users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicScimUsersUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.scim.Users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.scim.Users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiPublicScimUsersUserIdKey() {
  return ['api', '/api/public/scim/Users/{userId}', 'DELETE'] as const
}

export function useDeleteApiPublicScimUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.scim.Users>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.scim.Users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.scim.Users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.public.scim.Users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.scim.Users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPublicScimUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.scim.Users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.public.scim.Users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.scim.Users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.public.scim.Users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.public.scim.Users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.scim
          .Users(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicScoreConfigsKey(
  options?: Parameters<(typeof client.api.public)['score-configs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/score-configs', keyArgs] as const
}

export function useGetApiPublicScoreConfigs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['score-configs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public)['score-configs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public)['score-configs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicScoreConfigsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.public)['score-configs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public['score-configs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicScoreConfigs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['score-configs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public)['score-configs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public)['score-configs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicScoreConfigsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.public)['score-configs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public['score-configs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPublicScoreConfigsKey() {
  return ['api', '/api/public/score-configs', 'POST'] as const
}

export function usePostApiPublicScoreConfigs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['score-configs']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public)['score-configs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.public)['score-configs']['post']>[0]
      options?: Parameters<(typeof client.api.public)['score-configs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPublicScoreConfigsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.public)['score-configs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.public)['score-configs']['post']>[0]
        options?: Parameters<(typeof client.api.public)['score-configs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.public)['score-configs']['post']>[0]
            options?: Parameters<(typeof client.api.public)['score-configs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public['score-configs'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicScoreConfigsConfigIdKey(
  params: Parameters<(typeof client.api.public)['score-configs']>[0],
) {
  return ['api', '/api/public/score-configs/{configId}', params] as const
}

export function useGetApiPublicScoreConfigsConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.public)['score-configs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public)['score-configs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public)['score-configs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.public)['score-configs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicScoreConfigsConfigIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public)['score-configs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public['score-configs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicScoreConfigsConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.public)['score-configs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public)['score-configs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public)['score-configs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.public)['score-configs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicScoreConfigsConfigIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public)['score-configs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public['score-configs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiPublicScoreConfigsConfigIdKey() {
  return ['api', '/api/public/score-configs/{configId}', 'PATCH'] as const
}

export function usePatchApiPublicScoreConfigsConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.public)['score-configs']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public)['score-configs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public)['score-configs']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.public)['score-configs']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.api.public)['score-configs']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiPublicScoreConfigsConfigIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public)['score-configs']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.public)['score-configs']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.api.public)['score-configs']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api.public)['score-configs']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api.public)['score-configs']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public['score-configs'](params).patch(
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

export function getPostApiPublicScoresKey() {
  return ['api', '/api/public/scores', 'POST'] as const
}

export function usePostApiPublicScores<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.scores.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.scores.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.public.scores.post>[0]
      options?: Parameters<typeof client.api.public.scores.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPublicScoresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.public.scores.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.public.scores.post>[0]
        options?: Parameters<typeof client.api.public.scores.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.public.scores.post>[0]
            options?: Parameters<typeof client.api.public.scores.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.scores.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiPublicScoresScoreIdKey() {
  return ['api', '/api/public/scores/{scoreId}', 'DELETE'] as const
}

export function useDeleteApiPublicScoresScoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.scores>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.scores>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.scores>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.public.scores>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.scores>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPublicScoresScoreIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.scores>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.public.scores>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.scores>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.public.scores>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.public.scores>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.scores(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicV3ScoresKey(
  options?: Parameters<typeof client.api.public.v3.scores.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/v3/scores', keyArgs] as const
}

export function useGetApiPublicV3Scores<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v3.scores.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.v3.scores.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.v3.scores.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV3ScoresKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.public.v3.scores.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.v3.scores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicV3Scores<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v3.scores.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.v3.scores.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.v3.scores.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicV3ScoresKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.public.v3.scores.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.v3.scores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPublicSkillsKey(
  options?: Parameters<typeof client.api.public.skills.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/skills', keyArgs] as const
}

export function useGetApiPublicSkills<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.skills.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.skills.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.skills.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicSkillsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.public.skills.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.skills.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicSkills<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.skills.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.skills.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.skills.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicSkillsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.public.skills.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.skills.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPublicSkillsKey() {
  return ['api', '/api/public/skills', 'POST'] as const
}

export function usePostApiPublicSkills<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.skills.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.skills.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.public.skills.post>[0]
      options?: Parameters<typeof client.api.public.skills.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPublicSkillsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.public.skills.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.public.skills.post>[0]
        options?: Parameters<typeof client.api.public.skills.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.public.skills.post>[0]
            options?: Parameters<typeof client.api.public.skills.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.skills.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicSkillsSkillNameKey(
  params: Parameters<typeof client.api.public.skills>[0],
  options?: Parameters<ReturnType<typeof client.api.public.skills>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/skills/{skillName}', params, keyArgs] as const
}

export function useGetApiPublicSkillsSkillName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.skills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.skills>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.skills>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.skills>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicSkillsSkillNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.skills>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.skills(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicSkillsSkillName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.skills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.skills>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.skills>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.skills>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicSkillsSkillNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.skills>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.skills(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiPublicSkillsSkillNameKey() {
  return ['api', '/api/public/skills/{skillName}', 'PATCH'] as const
}

export function usePatchApiPublicSkillsSkillName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.skills>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.skills>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.skills>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.public.skills>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.skills>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiPublicSkillsSkillNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.skills>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.public.skills>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.skills>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.public.skills>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.public.skills>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.skills(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicSkillsFilesContentKey(
  options: Parameters<typeof client.api.public.skills.files.content.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/skills/files/content', keyArgs] as const
}

export function useGetApiPublicSkillsFilesContent<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.skills.files.content.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.skills.files.content.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.public.skills.files.content.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicSkillsFilesContentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.public.skills.files.content.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.skills.files.content.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicSkillsFilesContent<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.skills.files.content.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.skills.files.content.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.public.skills.files.content.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicSkillsFilesContentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.public.skills.files.content.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.skills.files.content.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiPublicSkillsSkillNameVersionsSkillVersionKey() {
  return ['api', '/api/public/skills/{skillName}/versions/{skillVersion}', 'DELETE'] as const
}

export function useDeleteApiPublicSkillsSkillNameVersionsSkillVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.skills>[0],
  params2: Parameters<ReturnType<typeof client.api.public.skills>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPublicSkillsSkillNameVersionsSkillVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public
          .skills(params)
          .versions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiPublicSkillsSkillNameVersionsSkillVersionKey() {
  return ['api', '/api/public/skills/{skillName}/versions/{skillVersion}', 'PATCH'] as const
}

export function usePatchApiPublicSkillsSkillNameVersionsSkillVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.skills>[0],
  params2: Parameters<ReturnType<typeof client.api.public.skills>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiPublicSkillsSkillNameVersionsSkillVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public
          .skills(params)
          .versions(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiPublicTracesTraceIdKey() {
  return ['api', '/api/public/traces/{traceId}', 'DELETE'] as const
}

export function useDeleteApiPublicTracesTraceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.traces>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.traces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.traces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.public.traces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.traces>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPublicTracesTraceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.traces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.public.traces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.traces>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.public.traces>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.public.traces>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.traces(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiPublicTracesKey() {
  return ['api', '/api/public/traces', 'DELETE'] as const
}

export function useDeleteApiPublicTraces<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.traces.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.public.traces.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.public.traces.delete>[0]
      options?: Parameters<typeof client.api.public.traces.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPublicTracesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.public.traces.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.public.traces.delete>[0]
        options?: Parameters<typeof client.api.public.traces.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.public.traces.delete>[0]
            options?: Parameters<typeof client.api.public.traces.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.traces.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicUnstableOrganizationsBillableUnitsKey(
  options: Parameters<
    (typeof client.api.public.unstable.organizations)['billable-units']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/unstable/organizations/billable-units', keyArgs] as const
}

export function useGetApiPublicUnstableOrganizationsBillableUnits<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.public.unstable.organizations)['billable-units']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.public.unstable.organizations)['billable-units']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.public.unstable.organizations)['billable-units']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableOrganizationsBillableUnitsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.api.public.unstable.organizations)['billable-units']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public.unstable.organizations['billable-units'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicUnstableOrganizationsBillableUnits<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.public.unstable.organizations)['billable-units']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.public.unstable.organizations)['billable-units']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.public.unstable.organizations)['billable-units']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableOrganizationsBillableUnitsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.api.public.unstable.organizations)['billable-units']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public.unstable.organizations['billable-units'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPublicUnstableDashboardWidgetsKey(
  options?: Parameters<(typeof client.api.public.unstable)['dashboard-widgets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/unstable/dashboard-widgets', keyArgs] as const
}

export function useGetApiPublicUnstableDashboardWidgets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public.unstable)['dashboard-widgets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableDashboardWidgetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public.unstable['dashboard-widgets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicUnstableDashboardWidgets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public.unstable)['dashboard-widgets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableDashboardWidgetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public.unstable['dashboard-widgets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPublicUnstableDashboardWidgetsKey() {
  return ['api', '/api/public/unstable/dashboard-widgets', 'POST'] as const
}

export function usePostApiPublicUnstableDashboardWidgets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.public.unstable)['dashboard-widgets']['post']>[0]
      options?: Parameters<(typeof client.api.public.unstable)['dashboard-widgets']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPublicUnstableDashboardWidgetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.public.unstable)['dashboard-widgets']['post']>[0]
        options?: Parameters<(typeof client.api.public.unstable)['dashboard-widgets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.public.unstable)['dashboard-widgets']['post']>[0]
            options?: Parameters<
              (typeof client.api.public.unstable)['dashboard-widgets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.unstable['dashboard-widgets'].post(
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

export function getGetApiPublicUnstableDashboardWidgetsWidgetIdKey(
  params: Parameters<(typeof client.api.public.unstable)['dashboard-widgets']>[0],
) {
  return ['api', '/api/public/unstable/dashboard-widgets/{widgetId}', params] as const
}

export function useGetApiPublicUnstableDashboardWidgetsWidgetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public.unstable)['dashboard-widgets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableDashboardWidgetsWidgetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public.unstable['dashboard-widgets'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicUnstableDashboardWidgetsWidgetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public.unstable)['dashboard-widgets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableDashboardWidgetsWidgetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public.unstable['dashboard-widgets'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiPublicUnstableDashboardWidgetsWidgetIdKey() {
  return ['api', '/api/public/unstable/dashboard-widgets/{widgetId}', 'DELETE'] as const
}

export function useDeleteApiPublicUnstableDashboardWidgetsWidgetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public.unstable)['dashboard-widgets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPublicUnstableDashboardWidgetsWidgetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.unstable['dashboard-widgets'](
          params,
        ).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiPublicUnstableDashboardWidgetsWidgetIdKey() {
  return ['api', '/api/public/unstable/dashboard-widgets/{widgetId}', 'PATCH'] as const
}

export function usePatchApiPublicUnstableDashboardWidgetsWidgetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public.unstable)['dashboard-widgets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiPublicUnstableDashboardWidgetsWidgetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.unstable['dashboard-widgets'](params).patch(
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

export function getGetApiPublicUnstableDashboardsKey(
  options?: Parameters<typeof client.api.public.unstable.dashboards.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/unstable/dashboards', keyArgs] as const
}

export function useGetApiPublicUnstableDashboards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.unstable.dashboards.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.unstable.dashboards.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.unstable.dashboards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableDashboardsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.public.unstable.dashboards.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.unstable.dashboards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicUnstableDashboards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.unstable.dashboards.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.unstable.dashboards.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.unstable.dashboards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableDashboardsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.public.unstable.dashboards.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.unstable.dashboards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPublicUnstableDashboardsKey() {
  return ['api', '/api/public/unstable/dashboards', 'POST'] as const
}

export function usePostApiPublicUnstableDashboards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.unstable.dashboards.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.unstable.dashboards.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.public.unstable.dashboards.post>[0]
      options?: Parameters<typeof client.api.public.unstable.dashboards.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPublicUnstableDashboardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.public.unstable.dashboards.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.public.unstable.dashboards.post>[0]
        options?: Parameters<typeof client.api.public.unstable.dashboards.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.public.unstable.dashboards.post>[0]
            options?: Parameters<typeof client.api.public.unstable.dashboards.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.unstable.dashboards.post(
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

export function getGetApiPublicUnstableDashboardsDashboardIdKey(
  params: Parameters<typeof client.api.public.unstable.dashboards>[0],
) {
  return ['api', '/api/public/unstable/dashboards/{dashboardId}', params] as const
}

export function useGetApiPublicUnstableDashboardsDashboardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.unstable.dashboards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableDashboardsDashboardIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.unstable
          .dashboards(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicUnstableDashboardsDashboardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.unstable.dashboards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableDashboardsDashboardIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.unstable
          .dashboards(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiPublicUnstableDashboardsDashboardIdKey() {
  return ['api', '/api/public/unstable/dashboards/{dashboardId}', 'DELETE'] as const
}

export function useDeleteApiPublicUnstableDashboardsDashboardId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.unstable.dashboards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPublicUnstableDashboardsDashboardIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.public.unstable.dashboards>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.unstable
          .dashboards(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiPublicUnstableDashboardsDashboardIdKey() {
  return ['api', '/api/public/unstable/dashboards/{dashboardId}', 'PATCH'] as const
}

export function usePatchApiPublicUnstableDashboardsDashboardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.unstable.dashboards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiPublicUnstableDashboardsDashboardIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.public.unstable.dashboards>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.unstable
          .dashboards(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiPublicUnstableDashboardsDashboardIdPlacementsKey() {
  return ['api', '/api/public/unstable/dashboards/{dashboardId}/placements', 'POST'] as const
}

export function usePostApiPublicUnstableDashboardsDashboardIdPlacements<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['placements']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.unstable.dashboards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['placements']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.public.unstable.dashboards>['placements']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.public.unstable.dashboards>['placements']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPublicUnstableDashboardsDashboardIdPlacementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['placements']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.public.unstable.dashboards>['placements']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.public.unstable.dashboards>['placements']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.public.unstable.dashboards>['placements']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.public.unstable.dashboards>['placements']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.unstable
          .dashboards(params)
          .placements.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiPublicUnstableDashboardsDashboardIdPlacementsPlacementIdKey() {
  return [
    'api',
    '/api/public/unstable/dashboards/{dashboardId}/placements/{placementId}',
    'DELETE',
  ] as const
}

export function useDeleteApiPublicUnstableDashboardsDashboardIdPlacementsPlacementId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['placements']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.unstable.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['placements']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.public.unstable.dashboards>['placements']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.public.unstable.dashboards>['placements']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.public.unstable.dashboards>['placements']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiPublicUnstableDashboardsDashboardIdPlacementsPlacementIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.public.unstable.dashboards>['placements']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.public.unstable.dashboards>['placements']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.public.unstable.dashboards>['placements']
          >['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.public.unstable.dashboards>['placements']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.public.unstable.dashboards>['placements']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.unstable
          .dashboards(params)
          .placements(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiPublicUnstableDashboardsDashboardIdPlacementsPlacementIdKey() {
  return [
    'api',
    '/api/public/unstable/dashboards/{dashboardId}/placements/{placementId}',
    'PATCH',
  ] as const
}

export function usePatchApiPublicUnstableDashboardsDashboardIdPlacementsPlacementId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['placements']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.unstable.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['placements']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.public.unstable.dashboards>['placements']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.public.unstable.dashboards>['placements']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.public.unstable.dashboards>['placements']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApiPublicUnstableDashboardsDashboardIdPlacementsPlacementIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.public.unstable.dashboards>['placements']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.public.unstable.dashboards>['placements']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.public.unstable.dashboards>['placements']
          >['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.public.unstable.dashboards>['placements']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.public.unstable.dashboards>['placements']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.public.unstable
          .dashboards(params)
          .placements(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPublicUnstableTopicFacetsKey(
  options?: Parameters<(typeof client.api.public.unstable)['topic-facets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/unstable/topic-facets', keyArgs] as const
}

export function useGetApiPublicUnstableTopicFacets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.unstable)['topic-facets']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public.unstable)['topic-facets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public.unstable)['topic-facets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableTopicFacetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.public.unstable)['topic-facets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.unstable['topic-facets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicUnstableTopicFacets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.unstable)['topic-facets']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public.unstable)['topic-facets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public.unstable)['topic-facets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableTopicFacetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.public.unstable)['topic-facets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.unstable['topic-facets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPublicUnstableTopicFacetsFacetIdKey(
  params: Parameters<(typeof client.api.public.unstable)['topic-facets']>[0],
) {
  return ['api', '/api/public/unstable/topic-facets/{facetId}', params] as const
}

export function useGetApiPublicUnstableTopicFacetsFacetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.unstable)['topic-facets']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public.unstable)['topic-facets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public.unstable)['topic-facets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.public.unstable)['topic-facets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableTopicFacetsFacetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public.unstable)['topic-facets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public.unstable['topic-facets'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicUnstableTopicFacetsFacetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.unstable)['topic-facets']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public.unstable)['topic-facets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public.unstable)['topic-facets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.public.unstable)['topic-facets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableTopicFacetsFacetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public.unstable)['topic-facets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public.unstable['topic-facets'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPublicUnstableTopicsKey(
  options?: Parameters<typeof client.api.public.unstable.topics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/unstable/topics', keyArgs] as const
}

export function useGetApiPublicUnstableTopics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.unstable.topics.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.unstable.topics.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.unstable.topics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableTopicsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.public.unstable.topics.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.unstable.topics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicUnstableTopics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.unstable.topics.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.public.unstable.topics.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.public.unstable.topics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableTopicsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.public.unstable.topics.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.unstable.topics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPublicUnstableTopicsTopicStableIdKey(
  params: Parameters<typeof client.api.public.unstable.topics>[0],
  options?: Parameters<ReturnType<typeof client.api.public.unstable.topics>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/unstable/topics/{topicStableId}', params, keyArgs] as const
}

export function useGetApiPublicUnstableTopicsTopicStableId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.topics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.unstable.topics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.topics>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.unstable.topics>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableTopicsTopicStableIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.topics>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.unstable.topics(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicUnstableTopicsTopicStableId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.topics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.public.unstable.topics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.topics>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.public.unstable.topics>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableTopicsTopicStableIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.topics>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.unstable.topics(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPublicUnstableTopicRulesKey(
  options?: Parameters<(typeof client.api.public.unstable)['topic-rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/unstable/topic-rules', keyArgs] as const
}

export function useGetApiPublicUnstableTopicRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.unstable)['topic-rules']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public.unstable)['topic-rules']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public.unstable)['topic-rules']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableTopicRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.public.unstable)['topic-rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.unstable['topic-rules'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicUnstableTopicRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.unstable)['topic-rules']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public.unstable)['topic-rules']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public.unstable)['topic-rules']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableTopicRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.public.unstable)['topic-rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public.unstable['topic-rules'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPublicUnstableTopicRulesRuleIdKey(
  params: Parameters<(typeof client.api.public.unstable)['topic-rules']>[0],
) {
  return ['api', '/api/public/unstable/topic-rules/{ruleId}', params] as const
}

export function useGetApiPublicUnstableTopicRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.unstable)['topic-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public.unstable)['topic-rules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public.unstable)['topic-rules']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.public.unstable)['topic-rules']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableTopicRulesRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public.unstable)['topic-rules']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public.unstable['topic-rules'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicUnstableTopicRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.unstable)['topic-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.public.unstable)['topic-rules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public.unstable)['topic-rules']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.public.unstable)['topic-rules']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableTopicRulesRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.public.unstable)['topic-rules']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public.unstable['topic-rules'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPublicUnstableTopicSummariesKey(
  options?: Parameters<(typeof client.api.public.unstable)['topic-summaries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/unstable/topic-summaries', keyArgs] as const
}

export function useGetApiPublicUnstableTopicSummaries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.unstable)['topic-summaries']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public.unstable)['topic-summaries']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public.unstable)['topic-summaries']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableTopicSummariesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.public.unstable)['topic-summaries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public.unstable['topic-summaries'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicUnstableTopicSummaries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.unstable)['topic-summaries']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public.unstable)['topic-summaries']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public.unstable)['topic-summaries']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableTopicSummariesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.public.unstable)['topic-summaries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public.unstable['topic-summaries'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPublicUnstableTopicAssignmentsKey(
  options?: Parameters<(typeof client.api.public.unstable)['topic-assignments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/unstable/topic-assignments', keyArgs] as const
}

export function useGetApiPublicUnstableTopicAssignments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.unstable)['topic-assignments']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public.unstable)['topic-assignments']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public.unstable)['topic-assignments']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableTopicAssignmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.public.unstable)['topic-assignments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public.unstable['topic-assignments'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicUnstableTopicAssignments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.unstable)['topic-assignments']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public.unstable)['topic-assignments']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public.unstable)['topic-assignments']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicUnstableTopicAssignmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.public.unstable)['topic-assignments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.public.unstable['topic-assignments'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
