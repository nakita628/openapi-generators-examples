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

export function getWellKnownKey() {
  return ['.well-known'] as const
}

export function getWellKnownMercureQueryKey(
  options?: Parameters<(typeof client)['.well-known']['mercure']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['.well-known', '/.well-known/mercure', keyArgs] as const
}

export function getWellKnownMercureQueryOptions(
  options?: Parameters<(typeof client)['.well-known']['mercure']['get']>[0],
) {
  return {
    queryKey: getWellKnownMercureQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['.well-known'].mercure.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWellKnownMercure<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['mercure']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['mercure']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['.well-known']['mercure']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['.well-known']['mercure']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWellKnownMercureQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['.well-known']['mercure']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWellKnownMercureQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['.well-known'].mercure.get({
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

export function usePostWellKnownMercure<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['mercure']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWellKnownMercureMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWellKnownOauthProtectedResourceWellKnownMercureQueryKey() {
  return ['.well-known', '/.well-known/oauth-protected-resource/.well-known/mercure'] as const
}

export function getWellKnownOauthProtectedResourceWellKnownMercureQueryOptions(
  options?: Parameters<
    (typeof client)['.well-known']['oauth-protected-resource']['.well-known']['mercure']['get']
  >[0],
) {
  return {
    queryKey: getWellKnownOauthProtectedResourceWellKnownMercureQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['.well-known']['oauth-protected-resource'][
        '.well-known'
      ].mercure.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWellKnownOauthProtectedResourceWellKnownMercure<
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
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['.well-known']['oauth-protected-resource']['.well-known']['mercure']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWellKnownOauthProtectedResourceWellKnownMercureQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['.well-known']['oauth-protected-resource']['.well-known']['mercure']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWellKnownOauthProtectedResourceWellKnownMercureQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['.well-known']['oauth-protected-resource'][
          '.well-known'
        ].mercure.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWellKnownMercureSubscriptionsQueryKey() {
  return ['.well-known', '/.well-known/mercure/subscriptions'] as const
}

export function getWellKnownMercureSubscriptionsQueryOptions(
  options?: Parameters<(typeof client)['.well-known']['mercure']['subscriptions']['get']>[0],
) {
  return {
    queryKey: getWellKnownMercureSubscriptionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['.well-known'].mercure.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWellKnownMercureSubscriptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWellKnownMercureSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['.well-known']['mercure']['subscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWellKnownMercureSubscriptionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['.well-known'].mercure.subscriptions.get({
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

export function getWellKnownMercureSubscriptionsMatchTypeMatchQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['.well-known']['mercure']['subscriptions']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>[0]
  >,
) {
  return [
    '.well-known',
    '/.well-known/mercure/subscriptions/{match_type}/{match}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getWellKnownMercureSubscriptionsMatchTypeMatchQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['.well-known']['mercure']['subscriptions']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWellKnownMercureSubscriptionsMatchTypeMatchQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['.well-known'].mercure
        .subscriptions(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWellKnownMercureSubscriptionsMatchTypeMatch<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['.well-known']['mercure']['subscriptions']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getWellKnownMercureSubscriptionsMatchTypeMatchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWellKnownMercureSubscriptionsMatchTypeMatchQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['.well-known'].mercure
          .subscriptions(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['.well-known']['mercure']['subscriptions']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>
    >[0]
  >,
) {
  return [
    '.well-known',
    '/.well-known/mercure/subscriptions/{match_type}/{match}/{subscriber}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['.well-known']['mercure']['subscriptions']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['.well-known'].mercure
        .subscriptions(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWellKnownMercureSubscriptionsMatchTypeMatchSubscriber<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['.well-known']['mercure']['subscriptions']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['.well-known'].mercure
          .subscriptions(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
