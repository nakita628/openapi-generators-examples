import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAdminKey() {
  return ['admin'] as const
}

export function getConsumersKey() {
  return ['consumers'] as const
}

export function getHealthyKey() {
  return ['healthy'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getOpenapiKey() {
  return ['openapi'] as const
}

export function getReadyKey() {
  return ['ready'] as const
}

export function getTopicsKey() {
  return ['topics'] as const
}

export function getPostConsumersGroupidKey() {
  return ['consumers', '/consumers/{groupid}', 'POST'] as const
}

export function usePostConsumersGroupid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.consumers>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.consumers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumers>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.consumers>['post']>[0]
        options?: Parameters<ReturnType<typeof client.consumers>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConsumersGroupidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumers>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.consumers>['post']>[0]
        options?: Parameters<ReturnType<typeof client.consumers>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.consumers>['post']>[0]
            options?: Parameters<ReturnType<typeof client.consumers>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.consumers(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConsumersGroupidInstancesNamePositionsBeginningKey() {
  return ['consumers', '/consumers/{groupid}/instances/{name}/positions/beginning', 'POST'] as const
}

export function usePostConsumersGroupidInstancesNamePositionsBeginning<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.consumers>['instances']
        >['positions']['beginning']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.consumers>['instances']
            >['positions']['beginning']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.consumers>['instances']
          >['positions']['beginning']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.consumers>['instances']
          >['positions']['beginning']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConsumersGroupidInstancesNamePositionsBeginningKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.consumers>['instances']
            >['positions']['beginning']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.consumers>['instances']
          >['positions']['beginning']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.consumers>['instances']
          >['positions']['beginning']['post']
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
                ReturnType<typeof client.consumers>['instances']
              >['positions']['beginning']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.consumers>['instances']
              >['positions']['beginning']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .consumers(params)
          .instances(params2)
          .positions.beginning.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConsumersGroupidInstancesNamePositionsEndKey() {
  return ['consumers', '/consumers/{groupid}/instances/{name}/positions/end', 'POST'] as const
}

export function usePostConsumersGroupidInstancesNamePositionsEnd<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['end']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['end']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['end']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['end']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConsumersGroupidInstancesNamePositionsEndKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['end']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['end']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['end']['post']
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
                ReturnType<typeof client.consumers>['instances']
              >['positions']['end']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.consumers>['instances']
              >['positions']['end']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .consumers(params)
          .instances(params2)
          .positions.end.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConsumersGroupidInstancesNameSubscriptionKey(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
) {
  return [
    'consumers',
    '/consumers/{groupid}/instances/{name}/subscription',
    params,
    params2,
  ] as const
}

export function useGetConsumersGroupidInstancesNameSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumersGroupidInstancesNameSubscriptionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .consumers(params)
          .instances(params2)
          .subscription.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumersGroupidInstancesNameSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumersGroupidInstancesNameSubscriptionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .consumers(params)
          .instances(params2)
          .subscription.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConsumersGroupidInstancesNameSubscriptionKey() {
  return ['consumers', '/consumers/{groupid}/instances/{name}/subscription', 'POST'] as const
}

export function usePostConsumersGroupidInstancesNameSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConsumersGroupidInstancesNameSubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['post']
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
              ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .consumers(params)
          .instances(params2)
          .subscription.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteConsumersGroupidInstancesNameSubscriptionKey() {
  return ['consumers', '/consumers/{groupid}/instances/{name}/subscription', 'DELETE'] as const
}

export function useDeleteConsumersGroupidInstancesNameSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteConsumersGroupidInstancesNameSubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['delete']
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
              ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .consumers(params)
          .instances(params2)
          .subscription.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConsumersGroupidInstancesNamePositionsKey() {
  return ['consumers', '/consumers/{groupid}/instances/{name}/positions', 'POST'] as const
}

export function usePostConsumersGroupidInstancesNamePositions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConsumersGroupidInstancesNamePositionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['post']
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
              ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .consumers(params)
          .instances(params2)
          .positions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConsumersGroupidInstancesNameAssignmentsKey() {
  return ['consumers', '/consumers/{groupid}/instances/{name}/assignments', 'POST'] as const
}

export function usePostConsumersGroupidInstancesNameAssignments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['assignments']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.consumers>['instances']>['assignments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['assignments']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['assignments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConsumersGroupidInstancesNameAssignmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.consumers>['instances']>['assignments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['assignments']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['assignments']['post']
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
              ReturnType<ReturnType<typeof client.consumers>['instances']>['assignments']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.consumers>['instances']>['assignments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .consumers(params)
          .instances(params2)
          .assignments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTopicsKey() {
  return ['topics', '/topics'] as const
}

export function useGetTopics<
  TError = Exclude<Awaited<ReturnType<typeof client.topics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.topics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.topics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTopicsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.topics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.topics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTopics<
  TError = Exclude<Awaited<ReturnType<typeof client.topics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.topics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.topics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTopicsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.topics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.topics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTopicsTopicnameKey(params: Parameters<typeof client.topics>[0]) {
  return ['topics', '/topics/{topicname}', params] as const
}

export function useGetTopicsTopicname<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.topics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.topics>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTopicsTopicnameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.topics(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTopicsTopicname<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.topics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.topics>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTopicsTopicnameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.topics(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTopicsTopicnameKey() {
  return ['topics', '/topics/{topicname}', 'POST'] as const
}

export function usePostTopicsTopicname<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.topics>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.topics>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.topics>['post']>[0]
        options?: Parameters<ReturnType<typeof client.topics>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTopicsTopicnameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.topics>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.topics>['post']>[0]
        options?: Parameters<ReturnType<typeof client.topics>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.topics>['post']>[0]
            options?: Parameters<ReturnType<typeof client.topics>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.topics(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminTopicsKey() {
  return ['admin', '/admin/topics', 'POST'] as const
}

export function usePostAdminTopics<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.topics.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.topics.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.topics.post>[0]
      options?: Parameters<typeof client.admin.topics.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminTopicsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.topics.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.topics.post>[0]
        options?: Parameters<typeof client.admin.topics.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.topics.post>[0]
            options?: Parameters<typeof client.admin.topics.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.topics.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConsumersGroupidInstancesNameRecordsKey(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
) {
  return ['consumers', '/consumers/{groupid}/instances/{name}/records', params, params2] as const
}

export function useGetConsumersGroupidInstancesNameRecords<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['records']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['records']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.consumers>['instances']>['records']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumersGroupidInstancesNameRecordsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['records']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .consumers(params)
          .instances(params2)
          .records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumersGroupidInstancesNameRecords<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['records']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['records']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.consumers>['instances']>['records']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumersGroupidInstancesNameRecordsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['records']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .consumers(params)
          .instances(params2)
          .records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTopicsTopicnamePartitionsKey(params: Parameters<typeof client.topics>[0]) {
  return ['topics', '/topics/{topicname}/partitions', params] as const
}

export function useGetTopicsTopicnamePartitions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.topics>['partitions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.topics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.topics>['partitions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.topics>['partitions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTopicsTopicnamePartitionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.topics>['partitions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.topics(params).partitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTopicsTopicnamePartitions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.topics>['partitions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.topics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.topics>['partitions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.topics>['partitions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTopicsTopicnamePartitionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.topics>['partitions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.topics(params).partitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTopicsTopicnamePartitionsPartitionidKey(
  params: Parameters<typeof client.topics>[0],
  params2: Parameters<ReturnType<typeof client.topics>['partitions']>[0],
) {
  return ['topics', '/topics/{topicname}/partitions/{partitionid}', params, params2] as const
}

export function useGetTopicsTopicnamePartitionsPartitionid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.topics>[0],
  params2: Parameters<ReturnType<typeof client.topics>['partitions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.topics>['partitions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTopicsTopicnamePartitionsPartitionidKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.topics(params).partitions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTopicsTopicnamePartitionsPartitionid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.topics>[0],
  params2: Parameters<ReturnType<typeof client.topics>['partitions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.topics>['partitions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTopicsTopicnamePartitionsPartitionidKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.topics(params).partitions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTopicsTopicnamePartitionsPartitionidKey() {
  return ['topics', '/topics/{topicname}/partitions/{partitionid}', 'POST'] as const
}

export function usePostTopicsTopicnamePartitionsPartitionid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.topics>[0],
  params2: Parameters<ReturnType<typeof client.topics>['partitions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.topics>['partitions']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.topics>['partitions']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTopicsTopicnamePartitionsPartitionidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.topics>['partitions']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.topics>['partitions']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.topics>['partitions']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.topics>['partitions']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .topics(params)
          .partitions(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTopicsTopicnamePartitionsPartitionidOffsetsKey(
  params: Parameters<typeof client.topics>[0],
  params2: Parameters<ReturnType<typeof client.topics>['partitions']>[0],
) {
  return [
    'topics',
    '/topics/{topicname}/partitions/{partitionid}/offsets',
    params,
    params2,
  ] as const
}

export function useGetTopicsTopicnamePartitionsPartitionidOffsets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['offsets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.topics>[0],
  params2: Parameters<ReturnType<typeof client.topics>['partitions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['offsets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.topics>['partitions']>['offsets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTopicsTopicnamePartitionsPartitionidOffsetsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['offsets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .topics(params)
          .partitions(params2)
          .offsets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTopicsTopicnamePartitionsPartitionidOffsets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['offsets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.topics>[0],
  params2: Parameters<ReturnType<typeof client.topics>['partitions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['offsets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.topics>['partitions']>['offsets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTopicsTopicnamePartitionsPartitionidOffsetsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['offsets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .topics(params)
          .partitions(params2)
          .offsets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteConsumersGroupidInstancesNameKey() {
  return ['consumers', '/consumers/{groupid}/instances/{name}', 'DELETE'] as const
}

export function useDeleteConsumersGroupidInstancesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.consumers>['instances']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteConsumersGroupidInstancesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.consumers>['instances']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['delete']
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
              ReturnType<ReturnType<typeof client.consumers>['instances']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.consumers>['instances']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .consumers(params)
          .instances(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConsumersGroupidInstancesNameOffsetsKey() {
  return ['consumers', '/consumers/{groupid}/instances/{name}/offsets', 'POST'] as const
}

export function usePostConsumersGroupidInstancesNameOffsets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['offsets']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.consumers>['instances']>['offsets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['offsets']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['offsets']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConsumersGroupidInstancesNameOffsetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.consumers>['instances']>['offsets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['offsets']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['offsets']['post']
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
              ReturnType<ReturnType<typeof client.consumers>['instances']>['offsets']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.consumers>['instances']>['offsets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .consumers(params)
          .instances(params2)
          .offsets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHealthyKey() {
  return ['healthy', '/healthy'] as const
}

export function useGetHealthy<
  TError = Exclude<Awaited<ReturnType<typeof client.healthy.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.healthy.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.healthy.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.healthy.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.healthy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthy<
  TError = Exclude<Awaited<ReturnType<typeof client.healthy.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.healthy.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.healthy.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.healthy.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.healthy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReadyKey() {
  return ['ready', '/ready'] as const
}

export function useGetReady<
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ready.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetReadyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ready.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReady<
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ready.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetReadyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ready.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOpenapiKey() {
  return ['openapi', '/openapi'] as const
}

export function useGetOpenapi<
  TError = Exclude<Awaited<ReturnType<typeof client.openapi.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.openapi.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOpenapiKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.openapi.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOpenapi<
  TError = Exclude<Awaited<ReturnType<typeof client.openapi.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.openapi.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOpenapiKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.openapi.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOpenapiV3Key() {
  return ['openapi', '/openapi/v3'] as const
}

export function useGetOpenapiV3<
  TError = Exclude<Awaited<ReturnType<typeof client.openapi.v3.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.openapi.v3.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.openapi.v3.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOpenapiV3Key() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.openapi.v3.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.openapi.v3.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOpenapiV3<
  TError = Exclude<Awaited<ReturnType<typeof client.openapi.v3.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.openapi.v3.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.openapi.v3.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOpenapiV3Key() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.openapi.v3.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.openapi.v3.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsKey() {
  return ['metrics', '/metrics'] as const
}

export function useGetMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMetricsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMetricsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIndexKey() {
  return ['', '/'] as const
}

export function useGetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'], TError>(
      swrKey,
      async () => {
        const { data, error } = await client.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
