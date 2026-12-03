import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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
  params: Parameters<typeof client.things>[0],
  options?: Parameters<ReturnType<typeof client.things>['shadow']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['things', '/things/{thingName}/shadow', params, keyArgs] as const
}

export function getThingsThingNameShadowQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: Parameters<ReturnType<typeof client.things>['shadow']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThingsThingNameShadowQueryKey>
  >({
    queryKey: getThingsThingNameShadowQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .things(params)
        .shadow.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.things>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingsThingNameShadowQueryKey>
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
      ...getThingsThingNameShadowQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseThingsThingNameShadow<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingsThingNameShadowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.things>['shadow']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getThingsThingNameShadowQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.things>[0]) {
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
      const { data, error } = await client.things(params).shadow.post(body, options)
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
  params: Parameters<typeof client.things>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.things>[0]) {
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
      const { data, error } = await client.things(params).shadow.delete(body, options)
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
  params: Parameters<typeof client.things>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.retainedMessage>[0],
) {
  return ['retainedMessage', '/retainedMessage/{topic}', params] as const
}

export function getRetainedMessageTopicQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retainedMessage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retainedMessage>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.retainedMessage>[0],
  options?: Parameters<ReturnType<typeof client.retainedMessage>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.retainedMessage>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRetainedMessageTopicQueryKey>
  >({
    queryKey: getRetainedMessageTopicQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .retainedMessage(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.retainedMessage>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.retainedMessage>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRetainedMessageTopicQueryKey>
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
      ...getRetainedMessageTopicQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRetainedMessageTopic<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retainedMessage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retainedMessage>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.retainedMessage>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.retainedMessage>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRetainedMessageTopicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retainedMessage>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRetainedMessageTopicQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiThingsShadowListNamedShadowsForThingThingNameQueryKey(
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

export function getApiThingsShadowListNamedShadowsForThingThingNameQueryOptions<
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
  params: Parameters<typeof client.api.things.shadow.ListNamedShadowsForThing>[0],
  options?: Parameters<
    ReturnType<typeof client.api.things.shadow.ListNamedShadowsForThing>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.things.shadow.ListNamedShadowsForThing>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiThingsShadowListNamedShadowsForThingThingNameQueryKey>
  >({
    queryKey: getApiThingsShadowListNamedShadowsForThingThingNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.things.shadow
        .ListNamedShadowsForThing(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.api.things.shadow.ListNamedShadowsForThing>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.things.shadow.ListNamedShadowsForThing>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiThingsShadowListNamedShadowsForThingThingNameQueryKey>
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
      ...getApiThingsShadowListNamedShadowsForThingThingNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiThingsShadowListNamedShadowsForThingThingName<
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
  params: Parameters<typeof client.api.things.shadow.ListNamedShadowsForThing>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.things.shadow.ListNamedShadowsForThing>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiThingsShadowListNamedShadowsForThingThingNameQueryKey>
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
  return useSuspenseQuery(
    {
      ...getApiThingsShadowListNamedShadowsForThingThingNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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

export function getRetainedMessageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.retainedMessage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retainedMessage.get>>['error'], null>,
>(options?: Parameters<typeof client.retainedMessage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.retainedMessage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRetainedMessageQueryKey>
  >({
    queryKey: getRetainedMessageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.retainedMessage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRetainedMessage<
  TData = Extract<Awaited<ReturnType<typeof client.retainedMessage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retainedMessage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.retainedMessage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRetainedMessageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.retainedMessage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRetainedMessageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRetainedMessage<
  TData = Extract<Awaited<ReturnType<typeof client.retainedMessage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retainedMessage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.retainedMessage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRetainedMessageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.retainedMessage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRetainedMessageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTopicsTopicMutationKey() {
  return ['topics', '/topics/{topic}', 'POST'] as const
}

export function getPostTopicsTopicMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.topics>[0]) {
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
      const { data, error } = await client.topics(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTopicsTopic<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.topics>[0],
  options?: {
    mutation?: Omit<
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
