import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1beta2Key() {
  return ['v1beta2'] as const
}

export function getPutV1beta2NameMutationKey() {
  return ['v1beta2', '/v1beta2/{name}', 'PUT'] as const
}

export function getPutV1beta2NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta2>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta2>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta2>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1beta2NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta2(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutV1beta2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1beta2>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta2>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta2>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta2>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1beta2NameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1beta2ProjectSubscriptionsQueryKey(
  params: Parameters<typeof client.v1beta2>[0],
  options?: Parameters<ReturnType<typeof client.v1beta2>['subscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta2', '/v1beta2/{project}/subscriptions', params, keyArgs] as const
}

export function getV1beta2ProjectSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta2>[0],
  options?: Parameters<ReturnType<typeof client.v1beta2>['subscriptions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta2>['subscriptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta2ProjectSubscriptionsQueryKey>
  >({
    queryKey: getV1beta2ProjectSubscriptionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta2(params)
        .subscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta2ProjectSubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta2>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta2>['subscriptions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta2ProjectSubscriptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta2>['subscriptions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1beta2ProjectSubscriptionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1beta2ProjectTopicsQueryKey(
  params: Parameters<typeof client.v1beta2>[0],
  options?: Parameters<ReturnType<typeof client.v1beta2>['topics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta2', '/v1beta2/{project}/topics', params, keyArgs] as const
}

export function getV1beta2ProjectTopicsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta2>[0],
  options?: Parameters<ReturnType<typeof client.v1beta2>['topics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta2>['topics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta2ProjectTopicsQueryKey>
  >({
    queryKey: getV1beta2ProjectTopicsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta2(params)
        .topics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta2ProjectTopics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['topics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta2>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta2>['topics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta2ProjectTopicsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta2>['topics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1beta2ProjectTopicsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1beta2SubscriptionQueryKey(params: Parameters<typeof client.v1beta2>[0]) {
  return ['v1beta2', '/v1beta2/{subscription}', params] as const
}

export function getV1beta2SubscriptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta2>[0],
  options?: Parameters<ReturnType<typeof client.v1beta2>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta2SubscriptionQueryKey>
  >({
    queryKey: getV1beta2SubscriptionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta2(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta2Subscription<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1beta2>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta2>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta2SubscriptionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta2>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1beta2SubscriptionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteV1beta2SubscriptionMutationKey() {
  return ['v1beta2', '/v1beta2/{subscription}', 'DELETE'] as const
}

export function getDeleteV1beta2SubscriptionMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta2>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1beta2>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta2>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1beta2SubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta2(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1beta2Subscription<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1beta2>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta2>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1beta2>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta2>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1beta2SubscriptionMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1beta2TopicQueryKey(params: Parameters<typeof client.v1beta2>[0]) {
  return ['v1beta2', '/v1beta2/{topic}', params] as const
}

export function getV1beta2TopicQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta2>[0],
  options?: Parameters<ReturnType<typeof client.v1beta2>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta2TopicQueryKey>
  >({
    queryKey: getV1beta2TopicQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta2(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta2Topic<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1beta2>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta2>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta2TopicQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta2>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1beta2TopicQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteV1beta2TopicMutationKey() {
  return ['v1beta2', '/v1beta2/{topic}', 'DELETE'] as const
}

export function getDeleteV1beta2TopicMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta2>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1beta2>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta2>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1beta2TopicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta2(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1beta2Topic<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1beta2>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta2>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1beta2>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta2>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1beta2TopicMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1beta2TopicSubscriptionsQueryKey(
  params: Parameters<typeof client.v1beta2>[0],
  options?: Parameters<ReturnType<typeof client.v1beta2>['subscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta2', '/v1beta2/{topic}/subscriptions', params, keyArgs] as const
}

export function getV1beta2TopicSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta2>[0],
  options?: Parameters<ReturnType<typeof client.v1beta2>['subscriptions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta2>['subscriptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta2TopicSubscriptionsQueryKey>
  >({
    queryKey: getV1beta2TopicSubscriptionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta2(params)
        .subscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta2TopicSubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta2>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta2>['subscriptions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta2TopicSubscriptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta2>['subscriptions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1beta2TopicSubscriptionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
