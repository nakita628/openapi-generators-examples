import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectThingsThingNameShadow<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.things>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getThingsThingNameShadowQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPostThingsThingNameShadow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.things>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostThingsThingNameShadowMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteThingsThingNameShadow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['shadow']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.things>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteThingsThingNameShadowMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectRetainedMessageTopic<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retainedMessage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retainedMessage>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.retainedMessage>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRetainedMessageTopicQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectApiThingsShadowListNamedShadowsForThingThingName<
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
  params: () => Parameters<typeof client.api.things.shadow.ListNamedShadowsForThing>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiThingsShadowListNamedShadowsForThingThingNameQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectRetainedMessage<
  TData = Extract<Awaited<ReturnType<typeof client.retainedMessage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retainedMessage.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.retainedMessage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRetainedMessageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.retainedMessage.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRetainedMessageQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostTopicsTopic<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.topics>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTopicsTopicMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
