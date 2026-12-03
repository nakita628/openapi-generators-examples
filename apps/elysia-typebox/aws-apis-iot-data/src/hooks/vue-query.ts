import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getThingsThingNameShadowQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.things>[0]>,
  options?: Parameters<ReturnType<typeof client.things>['shadow']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['things', '/things/{thingName}/shadow', toValue(params), keyArgs] as const
}

export function getThingsThingNameShadowQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.things>[0]>,
  options?: Parameters<ReturnType<typeof client.things>['shadow']['get']>[0],
) {
  return {
    queryKey: computed(() => getThingsThingNameShadowQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .things(toValue(params))
        .shadow.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useThingsThingNameShadow<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.things>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getThingsThingNameShadowQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.things>['shadow']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getThingsThingNameShadowQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .things(toValue(params))
          .shadow.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostThingsThingNameShadowMutationKey() {
  return ['things', '/things/{thingName}/shadow', 'POST'] as const
}

export function getPostThingsThingNameShadowMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.things>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.things>['shadow']['post']>[0]
      options?: Parameters<ReturnType<typeof client.things>['shadow']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostThingsThingNameShadowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.things(toValue(params)).shadow.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostThingsThingNameShadow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.things>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.things>['shadow']['post']>[0]
            options?: Parameters<ReturnType<typeof client.things>['shadow']['post']>[1]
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
  const mutationDefaults = getPostThingsThingNameShadowMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteThingsThingNameShadowMutationKey() {
  return ['things', '/things/{thingName}/shadow', 'DELETE'] as const
}

export function getDeleteThingsThingNameShadowMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.things>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.things>['shadow']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.things>['shadow']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteThingsThingNameShadowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.things(toValue(params)).shadow.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteThingsThingNameShadow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.things>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.things>['shadow']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.things>['shadow']['delete']>[1]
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
  const mutationDefaults = getDeleteThingsThingNameShadowMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRetainedMessageTopicQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.retainedMessage>[0]>,
) {
  return ['retainedMessage', '/retainedMessage/{topic}', toValue(params)] as const
}

export function getRetainedMessageTopicQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.retainedMessage>[0]>,
  options?: Parameters<ReturnType<typeof client.retainedMessage>['get']>[0],
) {
  return {
    queryKey: computed(() => getRetainedMessageTopicQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .retainedMessage(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRetainedMessageTopic<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retainedMessage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retainedMessage>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.retainedMessage>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.retainedMessage>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.retainedMessage>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRetainedMessageTopicQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retainedMessage>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRetainedMessageTopicQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .retainedMessage(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiThingsShadowListNamedShadowsForThingThingNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.things.shadow.ListNamedShadowsForThing>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.things.shadow.ListNamedShadowsForThing>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/things/shadow/ListNamedShadowsForThing/{thingName}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiThingsShadowListNamedShadowsForThingThingNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.things.shadow.ListNamedShadowsForThing>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.things.shadow.ListNamedShadowsForThing>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiThingsShadowListNamedShadowsForThingThingNameQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.things.shadow
        .ListNamedShadowsForThing(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiThingsShadowListNamedShadowsForThingThingName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.things.shadow.ListNamedShadowsForThing>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.things.shadow.ListNamedShadowsForThing>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.things.shadow.ListNamedShadowsForThing>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.things.shadow.ListNamedShadowsForThing>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.things.shadow.ListNamedShadowsForThing>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiThingsShadowListNamedShadowsForThingThingNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.things.shadow.ListNamedShadowsForThing>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiThingsShadowListNamedShadowsForThingThingNameQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.things.shadow
          .ListNamedShadowsForThing(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRetainedMessageQueryKey(
  options?: Parameters<typeof client.retainedMessage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['retainedMessage', '/retainedMessage', keyArgs] as const
}

export function getRetainedMessageQueryOptions(
  options?: Parameters<typeof client.retainedMessage.get>[0],
) {
  return {
    queryKey: getRetainedMessageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.retainedMessage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRetainedMessage<
  TData = Extract<Awaited<ReturnType<typeof client.retainedMessage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retainedMessage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.retainedMessage.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.retainedMessage.get>>, { error: null }>['data'],
          ReturnType<typeof getRetainedMessageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.retainedMessage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRetainedMessageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.retainedMessage.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTopicsTopicMutationKey() {
  return ['topics', '/topics/{topic}', 'POST'] as const
}

export function getPostTopicsTopicMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.topics>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.topics>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.topics>['post']>[0]
      options?: Parameters<ReturnType<typeof client.topics>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTopicsTopicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.topics(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTopicsTopic<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.topics>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.topics>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.topics>['post']>[0]
            options?: Parameters<ReturnType<typeof client.topics>['post']>[1]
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
  const mutationDefaults = getPostTopicsTopicMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
