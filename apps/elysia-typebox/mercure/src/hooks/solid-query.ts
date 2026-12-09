import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getWellKnownKey() {
  return ['.well-known'] as const
}

export function getWellKnownMercureQueryKey(
  options?: Parameters<(typeof client)['.well-known']['mercure']['get']>[0],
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
>(options?: Parameters<(typeof client)['.well-known']['mercure']['get']>[0]) {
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
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWellKnownMercure<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['mercure']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['mercure']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['.well-known']['mercure']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWellKnownMercureQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['.well-known']['mercure']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWellKnownMercureQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostWellKnownMercure<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['mercure']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWellKnownMercureMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWellKnownOauthProtectedResourceWellKnownMercureQueryKey() {
  return ['.well-known', '/.well-known/oauth-protected-resource/.well-known/mercure'] as const
}

export function getWellKnownOauthProtectedResourceWellKnownMercureQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['.well-known']['oauth-protected-resource']['.well-known']['mercure']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['.well-known']['oauth-protected-resource']['.well-known']['mercure']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client)['.well-known']['oauth-protected-resource']['.well-known']['mercure']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['.well-known']['oauth-protected-resource']['.well-known']['mercure']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWellKnownOauthProtectedResourceWellKnownMercureQueryKey>
  >({
    queryKey: getWellKnownOauthProtectedResourceWellKnownMercureQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['.well-known']['oauth-protected-resource'][
        '.well-known'
      ].mercure.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWellKnownOauthProtectedResourceWellKnownMercure<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['.well-known']['oauth-protected-resource']['.well-known']['mercure']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['.well-known']['oauth-protected-resource']['.well-known']['mercure']['get']
      >
    >['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['.well-known']['oauth-protected-resource']['.well-known']['mercure']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWellKnownOauthProtectedResourceWellKnownMercureQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['.well-known']['oauth-protected-resource']['.well-known']['mercure']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWellKnownOauthProtectedResourceWellKnownMercureQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createWellKnownMercureSubscriptions<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWellKnownMercureSubscriptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['.well-known']['mercure']['subscriptions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWellKnownMercureSubscriptionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getWellKnownMercureSubscriptionsMatchTypeMatchQueryKey(
  params: Parameters<(typeof client)['.well-known']['mercure']['subscriptions']>[0],
  params2: Parameters<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>[0],
) {
  return [
    '.well-known',
    '/.well-known/mercure/subscriptions/{match_type}/{match}',
    params,
    params2,
  ] as const
}

export function getWellKnownMercureSubscriptionsMatchTypeMatchQueryOptions<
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
    ReturnType<typeof getWellKnownMercureSubscriptionsMatchTypeMatchQueryKey>
  >({
    queryKey: getWellKnownMercureSubscriptionsMatchTypeMatchQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['.well-known'].mercure
        .subscriptions(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWellKnownMercureSubscriptionsMatchTypeMatch<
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
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getWellKnownMercureSubscriptionsMatchTypeMatchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWellKnownMercureSubscriptionsMatchTypeMatchQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberQueryKey(
  params: Parameters<(typeof client)['.well-known']['mercure']['subscriptions']>[0],
  params2: Parameters<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>
  >[0],
) {
  return [
    '.well-known',
    '/.well-known/mercure/subscriptions/{match_type}/{match}/{subscriber}',
    params,
    params2,
    params3,
  ] as const
}

export function getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['.well-known']['mercure']['subscriptions']>[0],
  params2: Parameters<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberQueryKey>
  >({
    queryKey: getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['.well-known'].mercure
        .subscriptions(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWellKnownMercureSubscriptionsMatchTypeMatchSubscriber<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['.well-known']['mercure']['subscriptions']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>
  >[0],
  params3: () => Parameters<
    ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
