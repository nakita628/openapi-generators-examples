import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getWellKnownKey() {
  return ['.well-known'] as const
}

export function getWellKnownMercureQueryKey(
  options: Parameters<(typeof client)['.well-known']['mercure']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['.well-known', '/.well-known/mercure', keyArgs] as const
}

export function getWellKnownMercureQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['mercure']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['mercure']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['.well-known']['mercure']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['.well-known']['mercure']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWellKnownMercureQueryKey>
  >({
    queryKey: getWellKnownMercureQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['.well-known'].mercure.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectWellKnownMercure<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['mercure']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['mercure']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['.well-known']['mercure']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWellKnownMercureQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['.well-known']['mercure']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getWellKnownMercureQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostWellKnownMercureMutationKey() {
  return ['.well-known', '/.well-known/mercure', 'POST'] as const
}

export function getPostWellKnownMercureMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['mercure']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['.well-known']['mercure']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['.well-known']['mercure']['post']>[0]
      options?: Parameters<(typeof client)['.well-known']['mercure']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWellKnownMercureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['.well-known'].mercure.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostWellKnownMercure<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['mercure']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['.well-known']['mercure']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['.well-known']['mercure']['post']>[0]
          options?: Parameters<(typeof client)['.well-known']['mercure']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWellKnownMercureMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getWellKnownMercureSubscriptionsQueryKey() {
  return ['.well-known', '/.well-known/mercure/subscriptions'] as const
}

export function getWellKnownMercureSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['.well-known']['mercure']['subscriptions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWellKnownMercureSubscriptionsQueryKey>
  >({
    queryKey: getWellKnownMercureSubscriptionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['.well-known'].mercure.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectWellKnownMercureSubscriptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWellKnownMercureSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['.well-known']['mercure']['subscriptions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWellKnownMercureSubscriptionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getWellKnownMercureSubscriptionsTopicQueryKey(
  params: Parameters<(typeof client)['.well-known']['mercure']['subscriptions']>[0],
) {
  return ['.well-known', '/.well-known/mercure/subscriptions/{topic}', params] as const
}

export function getWellKnownMercureSubscriptionsTopicQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['.well-known']['mercure']['subscriptions']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWellKnownMercureSubscriptionsTopicQueryKey>
  >({
    queryKey: getWellKnownMercureSubscriptionsTopicQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['.well-known'].mercure
        .subscriptions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWellKnownMercureSubscriptionsTopic<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['.well-known']['mercure']['subscriptions']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWellKnownMercureSubscriptionsTopicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWellKnownMercureSubscriptionsTopicQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getWellKnownMercureSubscriptionsTopicSubscriberQueryKey(
  params: Parameters<(typeof client)['.well-known']['mercure']['subscriptions']>[0],
  params2: Parameters<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>[0],
) {
  return [
    '.well-known',
    '/.well-known/mercure/subscriptions/{topic}/{subscriber}',
    params,
    params2,
  ] as const
}

export function getWellKnownMercureSubscriptionsTopicSubscriberQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['.well-known']['mercure']['subscriptions']>[0],
  params2: Parameters<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWellKnownMercureSubscriptionsTopicSubscriberQueryKey>
  >({
    queryKey: getWellKnownMercureSubscriptionsTopicSubscriberQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['.well-known'].mercure
        .subscriptions(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWellKnownMercureSubscriptionsTopicSubscriber<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['.well-known']['mercure']['subscriptions']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWellKnownMercureSubscriptionsTopicSubscriberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWellKnownMercureSubscriptionsTopicSubscriberQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}
