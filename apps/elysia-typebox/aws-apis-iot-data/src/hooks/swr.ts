import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getRetainedMessageKey() {
  return ['retainedMessage'] as const
}

export function getThingsKey() {
  return ['things'] as const
}

export function getTopicsKey() {
  return ['topics'] as const
}

export function getGetThingsThingNameShadowKey(
  params: Parameters<typeof client.things>[0],
  options?: Parameters<ReturnType<typeof client.things>['shadow']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['things', '/things/{thingName}/shadow', params, keyArgs] as const
}

export function useGetThingsThingNameShadow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.things>['shadow']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingsThingNameShadowKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.things(params).shadow.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThingsThingNameShadow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.things>['shadow']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingsThingNameShadowKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.things(params).shadow.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostThingsThingNameShadowKey() {
  return ['things', '/things/{thingName}/shadow', 'POST'] as const
}

export function usePostThingsThingNameShadow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.things>['shadow']['post']>[0]
        options?: Parameters<ReturnType<typeof client.things>['shadow']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostThingsThingNameShadowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.things>['shadow']['post']>[0]
        options?: Parameters<ReturnType<typeof client.things>['shadow']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.things>['shadow']['post']>[0]
            options?: Parameters<ReturnType<typeof client.things>['shadow']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.things(params).shadow.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteThingsThingNameShadowKey() {
  return ['things', '/things/{thingName}/shadow', 'DELETE'] as const
}

export function useDeleteThingsThingNameShadow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.things>['shadow']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.things>['shadow']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteThingsThingNameShadowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.things>['shadow']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.things>['shadow']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.things>['shadow']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.things>['shadow']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.things(params).shadow.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRetainedMessageTopicKey(
  params: Parameters<typeof client.retainedMessage>[0],
) {
  return ['retainedMessage', '/retainedMessage/{topic}', params] as const
}

export function useGetRetainedMessageTopic<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retainedMessage>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.retainedMessage>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.retainedMessage>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.retainedMessage>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRetainedMessageTopicKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.retainedMessage>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.retainedMessage(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRetainedMessageTopic<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retainedMessage>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.retainedMessage>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.retainedMessage>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.retainedMessage>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRetainedMessageTopicKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.retainedMessage>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.retainedMessage(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiThingsShadowListNamedShadowsForThingThingNameKey(
  params: Parameters<typeof client.api.things.shadow.ListNamedShadowsForThing>[0],
  options?: Parameters<
    ReturnType<typeof client.api.things.shadow.ListNamedShadowsForThing>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/things/shadow/ListNamedShadowsForThing/{thingName}',
    params,
    keyArgs,
  ] as const
}

export function useGetApiThingsShadowListNamedShadowsForThingThingName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.things.shadow.ListNamedShadowsForThing>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.things.shadow.ListNamedShadowsForThing>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.things.shadow.ListNamedShadowsForThing>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.things.shadow.ListNamedShadowsForThing>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiThingsShadowListNamedShadowsForThingThingNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.things.shadow.ListNamedShadowsForThing>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.things.shadow
          .ListNamedShadowsForThing(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiThingsShadowListNamedShadowsForThingThingName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.things.shadow.ListNamedShadowsForThing>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.things.shadow.ListNamedShadowsForThing>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.things.shadow.ListNamedShadowsForThing>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.things.shadow.ListNamedShadowsForThing>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiThingsShadowListNamedShadowsForThingThingNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.things.shadow.ListNamedShadowsForThing>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.things.shadow
          .ListNamedShadowsForThing(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRetainedMessageKey(
  options?: Parameters<typeof client.retainedMessage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['retainedMessage', '/retainedMessage', keyArgs] as const
}

export function useGetRetainedMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.retainedMessage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.retainedMessage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.retainedMessage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRetainedMessageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.retainedMessage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.retainedMessage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRetainedMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.retainedMessage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.retainedMessage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.retainedMessage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRetainedMessageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.retainedMessage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.retainedMessage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTopicsTopicKey() {
  return ['topics', '/topics/{topic}', 'POST'] as const
}

export function usePostTopicsTopic<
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
  const swrKey = customKey ?? getPostTopicsTopicKey()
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
