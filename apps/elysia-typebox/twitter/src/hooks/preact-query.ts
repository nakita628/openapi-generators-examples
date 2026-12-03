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

export function get_2Key() {
  return ['2'] as const
}

export function get2AccountQueryKey() {
  return ['2', '/2/account'] as const
}

export function get2AccountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['account']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['2']['account']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['2']['account']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof get2AccountQueryKey>
  >({
    queryKey: get2AccountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2Account<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['account']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['account']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2AccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['account']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2AccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2Account<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['account']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['account']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2AccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['account']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2AccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2AccountMutationKey() {
  return ['2', '/2/account', 'POST'] as const
}

export function getPost2AccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['account']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['2']['account']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['account']['post']>[0]
      options?: Parameters<(typeof client)['2']['account']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2AccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].account.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2Account<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['account']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['account']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['account']['post']>[0]
          options?: Parameters<(typeof client)['2']['account']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2AccountMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2AccountActivitySubscriptionsCountQueryKey() {
  return ['2', '/2/account_activity/subscriptions/count'] as const
}

export function get2AccountActivitySubscriptionsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['account_activity']['subscriptions']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['account_activity']['subscriptions']['count']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client)['2']['account_activity']['subscriptions']['count']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2']['account_activity']['subscriptions']['count']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2AccountActivitySubscriptionsCountQueryKey>
  >({
    queryKey: get2AccountActivitySubscriptionsCountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].account_activity.subscriptions.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2AccountActivitySubscriptionsCount<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['account_activity']['subscriptions']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['account_activity']['subscriptions']['count']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['2']['account_activity']['subscriptions']['count']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2AccountActivitySubscriptionsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['2']['account_activity']['subscriptions']['count']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2AccountActivitySubscriptionsCountQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2AccountActivitySubscriptionsCount<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['account_activity']['subscriptions']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['account_activity']['subscriptions']['count']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['2']['account_activity']['subscriptions']['count']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2AccountActivitySubscriptionsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['2']['account_activity']['subscriptions']['count']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2AccountActivitySubscriptionsCountQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2AccountActivityWebhooksWebhookIdSubscriptionsAllQueryKey(
  params: Parameters<(typeof client)['2']['account_activity']['webhooks']>[0],
) {
  return ['2', '/2/account_activity/webhooks/{webhook_id}/subscriptions/all', params] as const
}

export function get2AccountActivityWebhooksWebhookIdSubscriptionsAllQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2']['account_activity']['webhooks']
        >['subscriptions']['all']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2']['account_activity']['webhooks']
        >['subscriptions']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['account_activity']['webhooks']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2']['account_activity']['webhooks']>['subscriptions']['all']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2']['account_activity']['webhooks']
          >['subscriptions']['all']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2AccountActivityWebhooksWebhookIdSubscriptionsAllQueryKey>
  >({
    queryKey: get2AccountActivityWebhooksWebhookIdSubscriptionsAllQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].account_activity
        .webhooks(params)
        .subscriptions.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2AccountActivityWebhooksWebhookIdSubscriptionsAll<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2']['account_activity']['webhooks']
        >['subscriptions']['all']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2']['account_activity']['webhooks']
        >['subscriptions']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['account_activity']['webhooks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2']['account_activity']['webhooks']
              >['subscriptions']['all']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2AccountActivityWebhooksWebhookIdSubscriptionsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2']['account_activity']['webhooks']
      >['subscriptions']['all']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2AccountActivityWebhooksWebhookIdSubscriptionsAllQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2AccountActivityWebhooksWebhookIdSubscriptionsAll<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2']['account_activity']['webhooks']
        >['subscriptions']['all']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2']['account_activity']['webhooks']
        >['subscriptions']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['account_activity']['webhooks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2']['account_activity']['webhooks']
              >['subscriptions']['all']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2AccountActivityWebhooksWebhookIdSubscriptionsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2']['account_activity']['webhooks']
      >['subscriptions']['all']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2AccountActivityWebhooksWebhookIdSubscriptionsAllQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost2AccountActivityWebhooksWebhookIdSubscriptionsAllMutationKey() {
  return ['2', '/2/account_activity/webhooks/{webhook_id}/subscriptions/all', 'POST'] as const
}

export function getPost2AccountActivityWebhooksWebhookIdSubscriptionsAllMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2']['account_activity']['webhooks']
        >['subscriptions']['all']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['account_activity']['webhooks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2']['account_activity']['webhooks']
          >['subscriptions']['all']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client)['2']['account_activity']['webhooks']
        >['subscriptions']['all']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client)['2']['account_activity']['webhooks']
        >['subscriptions']['all']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2AccountActivityWebhooksWebhookIdSubscriptionsAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].account_activity
        .webhooks(params)
        .subscriptions.all.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2AccountActivityWebhooksWebhookIdSubscriptionsAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2']['account_activity']['webhooks']
        >['subscriptions']['all']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['account_activity']['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2']['account_activity']['webhooks']
              >['subscriptions']['all']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client)['2']['account_activity']['webhooks']
            >['subscriptions']['all']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client)['2']['account_activity']['webhooks']
            >['subscriptions']['all']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2AccountActivityWebhooksWebhookIdSubscriptionsAllMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2AccountActivityWebhooksWebhookIdSubscriptionsAllListQueryKey(
  params: Parameters<(typeof client)['2']['account_activity']['webhooks']>[0],
) {
  return ['2', '/2/account_activity/webhooks/{webhook_id}/subscriptions/all/list', params] as const
}

export function get2AccountActivityWebhooksWebhookIdSubscriptionsAllListQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2']['account_activity']['webhooks']
        >['subscriptions']['all']['list']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2']['account_activity']['webhooks']
        >['subscriptions']['all']['list']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['account_activity']['webhooks']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client)['2']['account_activity']['webhooks']
    >['subscriptions']['all']['list']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2']['account_activity']['webhooks']
          >['subscriptions']['all']['list']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2AccountActivityWebhooksWebhookIdSubscriptionsAllListQueryKey>
  >({
    queryKey: get2AccountActivityWebhooksWebhookIdSubscriptionsAllListQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].account_activity
        .webhooks(params)
        .subscriptions.all.list.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2AccountActivityWebhooksWebhookIdSubscriptionsAllList<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2']['account_activity']['webhooks']
        >['subscriptions']['all']['list']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2']['account_activity']['webhooks']
        >['subscriptions']['all']['list']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['account_activity']['webhooks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2']['account_activity']['webhooks']
              >['subscriptions']['all']['list']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2AccountActivityWebhooksWebhookIdSubscriptionsAllListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2']['account_activity']['webhooks']
      >['subscriptions']['all']['list']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2AccountActivityWebhooksWebhookIdSubscriptionsAllListQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2AccountActivityWebhooksWebhookIdSubscriptionsAllList<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2']['account_activity']['webhooks']
        >['subscriptions']['all']['list']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2']['account_activity']['webhooks']
        >['subscriptions']['all']['list']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['account_activity']['webhooks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2']['account_activity']['webhooks']
              >['subscriptions']['all']['list']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2AccountActivityWebhooksWebhookIdSubscriptionsAllListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2']['account_activity']['webhooks']
      >['subscriptions']['all']['list']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2AccountActivityWebhooksWebhookIdSubscriptionsAllListQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDelete2AccountActivityWebhooksWebhookIdSubscriptionsUserIdAllMutationKey() {
  return [
    '2',
    '/2/account_activity/webhooks/{webhook_id}/subscriptions/{user_id}/all',
    'DELETE',
  ] as const
}

export function getDelete2AccountActivityWebhooksWebhookIdSubscriptionsUserIdAllMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2']['account_activity']['webhooks']>['subscriptions']
        >['all']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['account_activity']['webhooks']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2']['account_activity']['webhooks']>['subscriptions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2']['account_activity']['webhooks']>['subscriptions']
          >['all']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2']['account_activity']['webhooks']>['subscriptions']
        >['all']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2']['account_activity']['webhooks']>['subscriptions']
        >['all']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2AccountActivityWebhooksWebhookIdSubscriptionsUserIdAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].account_activity
        .webhooks(params)
        .subscriptions(params2)
        .all.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2AccountActivityWebhooksWebhookIdSubscriptionsUserIdAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2']['account_activity']['webhooks']>['subscriptions']
        >['all']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['account_activity']['webhooks']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2']['account_activity']['webhooks']>['subscriptions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2']['account_activity']['webhooks']>['subscriptions']
              >['all']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2']['account_activity']['webhooks']>['subscriptions']
            >['all']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2']['account_activity']['webhooks']>['subscriptions']
            >['all']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDelete2AccountActivityWebhooksWebhookIdSubscriptionsUserIdAllMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2ActivityStreamQueryKey(
  options?: Parameters<(typeof client)['2']['activity']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/activity/stream', keyArgs] as const
}

export function get2ActivityStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['activity']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['activity']['stream']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['activity']['stream']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['activity']['stream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ActivityStreamQueryKey>
  >({
    queryKey: get2ActivityStreamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].activity.stream.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2ActivityStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['activity']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['activity']['stream']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['activity']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ActivityStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['activity']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2ActivityStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2ActivityStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['activity']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['activity']['stream']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['activity']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ActivityStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['activity']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2ActivityStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2ActivitySubscriptionsQueryKey(
  options?: Parameters<(typeof client)['2']['activity']['subscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/activity/subscriptions', keyArgs] as const
}

export function get2ActivitySubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['activity']['subscriptions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ActivitySubscriptionsQueryKey>
  >({
    queryKey: get2ActivitySubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].activity.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2ActivitySubscriptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ActivitySubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['activity']['subscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2ActivitySubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2ActivitySubscriptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ActivitySubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['activity']['subscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2ActivitySubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2ActivitySubscriptionsMutationKey() {
  return ['2', '/2/activity/subscriptions', 'POST'] as const
}

export function getPost2ActivitySubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['activity']['subscriptions']['post']>[0]
      options?: Parameters<(typeof client)['2']['activity']['subscriptions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ActivitySubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].activity.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ActivitySubscriptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['activity']['subscriptions']['post']>[0]
          options?: Parameters<(typeof client)['2']['activity']['subscriptions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ActivitySubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2ActivitySubscriptionsMutationKey() {
  return ['2', '/2/activity/subscriptions', 'DELETE'] as const
}

export function getDelete2ActivitySubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['2']['activity']['subscriptions']['delete']>[0]
      options: Parameters<(typeof client)['2']['activity']['subscriptions']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2ActivitySubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].activity.subscriptions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2ActivitySubscriptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['2']['activity']['subscriptions']['delete']>[0]
          options: Parameters<(typeof client)['2']['activity']['subscriptions']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2ActivitySubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPut2ActivitySubscriptionsSubscriptionIdMutationKey() {
  return ['2', '/2/activity/subscriptions/{subscription_id}', 'PUT'] as const
}

export function getPut2ActivitySubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['activity']['subscriptions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['activity']['subscriptions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['activity']['subscriptions']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['activity']['subscriptions']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['activity']['subscriptions']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut2ActivitySubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].activity.subscriptions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut2ActivitySubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['activity']['subscriptions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['activity']['subscriptions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['activity']['subscriptions']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['activity']['subscriptions']>['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['activity']['subscriptions']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut2ActivitySubscriptionsSubscriptionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2ActivitySubscriptionsSubscriptionIdMutationKey() {
  return ['2', '/2/activity/subscriptions/{subscription_id}', 'DELETE'] as const
}

export function getDelete2ActivitySubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['activity']['subscriptions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['activity']['subscriptions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['activity']['subscriptions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2']['activity']['subscriptions']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['activity']['subscriptions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2ActivitySubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].activity.subscriptions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2ActivitySubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['activity']['subscriptions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['activity']['subscriptions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['activity']['subscriptions']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['2']['activity']['subscriptions']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['activity']['subscriptions']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2ActivitySubscriptionsSubscriptionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2ArticlesDraftMutationKey() {
  return ['2', '/2/articles/draft', 'POST'] as const
}

export function getPost2ArticlesDraftMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['articles']['draft']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['articles']['draft']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['articles']['draft']['post']>[0]
      options?: Parameters<(typeof client)['2']['articles']['draft']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ArticlesDraftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].articles.draft.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ArticlesDraft<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['articles']['draft']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['articles']['draft']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['articles']['draft']['post']>[0]
          options?: Parameters<(typeof client)['2']['articles']['draft']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ArticlesDraftMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2ArticlesArticleIdPublishMutationKey() {
  return ['2', '/2/articles/{article_id}/publish', 'POST'] as const
}

export function getPost2ArticlesArticleIdPublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['articles']>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['articles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['articles']>['publish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2']['articles']>['publish']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['articles']>['publish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ArticlesArticleIdPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].articles(params).publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ArticlesArticleIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['articles']>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['articles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['articles']>['publish']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2']['articles']>['publish']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['articles']>['publish']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ArticlesArticleIdPublishMutationOptions<TError, TOnMutateResult>(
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

export function get2BotsQueryKey(options?: Parameters<(typeof client)['2']['bots']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/bots', keyArgs] as const
}

export function get2BotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['bots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['bots']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['2']['bots']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['2']['bots']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof get2BotsQueryKey>
  >({
    queryKey: get2BotsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].bots.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2Bots<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['bots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['bots']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['2']['bots']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof get2BotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['bots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2BotsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2Bots<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['bots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['bots']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['2']['bots']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof get2BotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['bots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2BotsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2BotsMutationKey() {
  return ['2', '/2/bots', 'POST'] as const
}

export function getPost2BotsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['bots']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['2']['bots']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['bots']['post']>[0]
      options?: Parameters<(typeof client)['2']['bots']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2BotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].bots.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2Bots<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['bots']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['2']['bots']['post']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['bots']['post']>[0]
          options?: Parameters<(typeof client)['2']['bots']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2BotsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPut2BotsIdMutationKey() {
  return ['2', '/2/bots/{id}', 'PUT'] as const
}

export function getPut2BotsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['bots']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['bots']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['bots']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut2BotsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].bots(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut2BotsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['bots']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['bots']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['bots']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut2BotsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2BotsIdMutationKey() {
  return ['2', '/2/bots/{id}', 'DELETE'] as const
}

export function getDelete2BotsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['bots']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2']['bots']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['bots']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2BotsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].bots(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2BotsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['bots']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2']['bots']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['bots']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2BotsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2BotsIdTokenMutationKey() {
  return ['2', '/2/bots/{id}/token', 'POST'] as const
}

export function getPost2BotsIdTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['bots']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['token']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['bots']>['token']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['bots']>['token']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2BotsIdTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].bots(params).token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2BotsIdToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['bots']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['token']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['bots']>['token']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['bots']>['token']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2BotsIdTokenMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2BotsIdTokenMutationKey() {
  return ['2', '/2/bots/{id}/token', 'DELETE'] as const
}

export function getDelete2BotsIdTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['token']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['bots']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['token']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2']['bots']>['token']['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['bots']>['token']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2BotsIdTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].bots(params).token.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2BotsIdToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['token']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['bots']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['token']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2']['bots']>['token']['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['bots']>['token']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2BotsIdTokenMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2BroadcastsQueryKey(
  options?: Parameters<(typeof client)['2']['broadcasts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/broadcasts', keyArgs] as const
}

export function get2BroadcastsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['broadcasts']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['2']['broadcasts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['broadcasts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2BroadcastsQueryKey>
  >({
    queryKey: get2BroadcastsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].broadcasts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2Broadcasts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['broadcasts']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['broadcasts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2BroadcastsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['broadcasts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2BroadcastsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2Broadcasts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['broadcasts']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['broadcasts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2BroadcastsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['broadcasts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2BroadcastsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2BroadcastsMutationKey() {
  return ['2', '/2/broadcasts', 'POST'] as const
}

export function getPost2BroadcastsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['broadcasts']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['broadcasts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['broadcasts']['post']>[0]
      options?: Parameters<(typeof client)['2']['broadcasts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2BroadcastsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].broadcasts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2Broadcasts<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['broadcasts']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['broadcasts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['broadcasts']['post']>[0]
          options?: Parameters<(typeof client)['2']['broadcasts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2BroadcastsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2BroadcastsCategoriesQueryKey() {
  return ['2', '/2/broadcasts/categories'] as const
}

export function get2BroadcastsCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['categories']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['broadcasts']['categories']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['broadcasts']['categories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2BroadcastsCategoriesQueryKey>
  >({
    queryKey: get2BroadcastsCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].broadcasts.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2BroadcastsCategories<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['categories']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['broadcasts']['categories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2BroadcastsCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['broadcasts']['categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2BroadcastsCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2BroadcastsCategories<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['categories']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['broadcasts']['categories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2BroadcastsCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['broadcasts']['categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2BroadcastsCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2BroadcastsChatModeratorsQueryKey(
  options?: Parameters<(typeof client)['2']['broadcasts']['chat']['moderators']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/broadcasts/chat/moderators', keyArgs] as const
}

export function get2BroadcastsChatModeratorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['broadcasts']['chat']['moderators']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2BroadcastsChatModeratorsQueryKey>
  >({
    queryKey: get2BroadcastsChatModeratorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].broadcasts.chat.moderators.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2BroadcastsChatModerators<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2BroadcastsChatModeratorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['broadcasts']['chat']['moderators']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2BroadcastsChatModeratorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2BroadcastsChatModerators<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2BroadcastsChatModeratorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['broadcasts']['chat']['moderators']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2BroadcastsChatModeratorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2BroadcastsChatModeratorsMutationKey() {
  return ['2', '/2/broadcasts/chat/moderators', 'POST'] as const
}

export function getPost2BroadcastsChatModeratorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['broadcasts']['chat']['moderators']['post']>[0]
      options?: Parameters<(typeof client)['2']['broadcasts']['chat']['moderators']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2BroadcastsChatModeratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].broadcasts.chat.moderators.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2BroadcastsChatModerators<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['broadcasts']['chat']['moderators']['post']>[0]
          options?: Parameters<(typeof client)['2']['broadcasts']['chat']['moderators']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2BroadcastsChatModeratorsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2BroadcastsChatModeratorsUserIdMutationKey() {
  return ['2', '/2/broadcasts/chat/moderators/{user_id}', 'DELETE'] as const
}

export function getDelete2BroadcastsChatModeratorsUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['broadcasts']['chat']['moderators']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2BroadcastsChatModeratorsUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].broadcasts.chat
        .moderators(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2BroadcastsChatModeratorsUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['broadcasts']['chat']['moderators']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2BroadcastsChatModeratorsUserIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2BroadcastsChatMutesQueryKey(
  options?: Parameters<(typeof client)['2']['broadcasts']['chat']['mutes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/broadcasts/chat/mutes', keyArgs] as const
}

export function get2BroadcastsChatMutesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['broadcasts']['chat']['mutes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2BroadcastsChatMutesQueryKey>
  >({
    queryKey: get2BroadcastsChatMutesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].broadcasts.chat.mutes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2BroadcastsChatMutes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2BroadcastsChatMutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['broadcasts']['chat']['mutes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2BroadcastsChatMutesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2BroadcastsChatMutes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2BroadcastsChatMutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['broadcasts']['chat']['mutes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2BroadcastsChatMutesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2BroadcastsChatMutesMutationKey() {
  return ['2', '/2/broadcasts/chat/mutes', 'POST'] as const
}

export function getPost2BroadcastsChatMutesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['broadcasts']['chat']['mutes']['post']>[0]
      options?: Parameters<(typeof client)['2']['broadcasts']['chat']['mutes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2BroadcastsChatMutesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].broadcasts.chat.mutes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2BroadcastsChatMutes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['broadcasts']['chat']['mutes']['post']>[0]
          options?: Parameters<(typeof client)['2']['broadcasts']['chat']['mutes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2BroadcastsChatMutesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2BroadcastsChatMutesUserIdMutationKey() {
  return ['2', '/2/broadcasts/chat/mutes/{user_id}', 'DELETE'] as const
}

export function getDelete2BroadcastsChatMutesUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['broadcasts']['chat']['mutes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2BroadcastsChatMutesUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].broadcasts.chat.mutes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2BroadcastsChatMutesUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['broadcasts']['chat']['mutes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2BroadcastsChatMutesUserIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2BroadcastsScheduledQueryKey(
  options?: Parameters<(typeof client)['2']['broadcasts']['scheduled']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/broadcasts/scheduled', keyArgs] as const
}

export function get2BroadcastsScheduledQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['scheduled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['scheduled']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['broadcasts']['scheduled']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['broadcasts']['scheduled']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2BroadcastsScheduledQueryKey>
  >({
    queryKey: get2BroadcastsScheduledQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].broadcasts.scheduled.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2BroadcastsScheduled<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['scheduled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['scheduled']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['broadcasts']['scheduled']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2BroadcastsScheduledQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['broadcasts']['scheduled']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2BroadcastsScheduledQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2BroadcastsScheduled<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['scheduled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['scheduled']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['broadcasts']['scheduled']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2BroadcastsScheduledQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['broadcasts']['scheduled']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2BroadcastsScheduledQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2BroadcastsScheduledMutationKey() {
  return ['2', '/2/broadcasts/scheduled', 'POST'] as const
}

export function getPost2BroadcastsScheduledMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['scheduled']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['broadcasts']['scheduled']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['broadcasts']['scheduled']['post']>[0]
      options?: Parameters<(typeof client)['2']['broadcasts']['scheduled']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2BroadcastsScheduledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].broadcasts.scheduled.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2BroadcastsScheduled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['scheduled']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['broadcasts']['scheduled']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['broadcasts']['scheduled']['post']>[0]
          options?: Parameters<(typeof client)['2']['broadcasts']['scheduled']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2BroadcastsScheduledMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2BroadcastsScheduledIdQueryKey(
  params: Parameters<(typeof client)['2']['broadcasts']['scheduled']>[0],
) {
  return ['2', '/2/broadcasts/scheduled/{id}', params] as const
}

export function get2BroadcastsScheduledIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']['scheduled']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2BroadcastsScheduledIdQueryKey>
  >({
    queryKey: get2BroadcastsScheduledIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].broadcasts
        .scheduled(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2BroadcastsScheduledId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']['scheduled']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2BroadcastsScheduledIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2BroadcastsScheduledIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2BroadcastsScheduledId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']['scheduled']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2BroadcastsScheduledIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2BroadcastsScheduledIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPut2BroadcastsScheduledIdMutationKey() {
  return ['2', '/2/broadcasts/scheduled/{id}', 'PUT'] as const
}

export function getPut2BroadcastsScheduledIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['broadcasts']['scheduled']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut2BroadcastsScheduledIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].broadcasts.scheduled(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut2BroadcastsScheduledId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['broadcasts']['scheduled']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut2BroadcastsScheduledIdMutationOptions<TError, TOnMutateResult>(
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

export function getDelete2BroadcastsScheduledIdMutationKey() {
  return ['2', '/2/broadcasts/scheduled/{id}', 'DELETE'] as const
}

export function getDelete2BroadcastsScheduledIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['broadcasts']['scheduled']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2BroadcastsScheduledIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].broadcasts.scheduled(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2BroadcastsScheduledId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['broadcasts']['scheduled']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2BroadcastsScheduledIdMutationOptions<TError, TOnMutateResult>(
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

export function getPost2BroadcastsScheduledIdLiveMutationKey() {
  return ['2', '/2/broadcasts/scheduled/{id}/live', 'POST'] as const
}

export function getPost2BroadcastsScheduledIdLiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['live']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['broadcasts']['scheduled']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['live']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['live']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['live']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2BroadcastsScheduledIdLiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].broadcasts
        .scheduled(params)
        .live.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2BroadcastsScheduledIdLive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['live']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['broadcasts']['scheduled']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['live']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['live']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['live']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2BroadcastsScheduledIdLiveMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2BroadcastsIdQueryKey(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/broadcasts/{id}', params, keyArgs] as const
}

export function get2BroadcastsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2BroadcastsIdQueryKey>
  >({
    queryKey: get2BroadcastsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .broadcasts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2BroadcastsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2BroadcastsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2BroadcastsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2BroadcastsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2BroadcastsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2BroadcastsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPut2BroadcastsIdMutationKey() {
  return ['2', '/2/broadcasts/{id}', 'PUT'] as const
}

export function getPut2BroadcastsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['broadcasts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut2BroadcastsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].broadcasts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut2BroadcastsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut2BroadcastsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2BroadcastsIdMutationKey() {
  return ['2', '/2/broadcasts/{id}', 'DELETE'] as const
}

export function getDelete2BroadcastsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['broadcasts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2BroadcastsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].broadcasts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2BroadcastsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2BroadcastsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2BroadcastsIdChatQueryKey(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/broadcasts/{id}/chat', params, keyArgs] as const
}

export function get2BroadcastsIdChatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2BroadcastsIdChatQueryKey>
  >({
    queryKey: get2BroadcastsIdChatQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .broadcasts(params)
        .chat.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2BroadcastsIdChat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2BroadcastsIdChatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2BroadcastsIdChatQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2BroadcastsIdChat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2BroadcastsIdChatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2BroadcastsIdChatQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2BroadcastsIdChatMutationKey() {
  return ['2', '/2/broadcasts/{id}/chat', 'POST'] as const
}

export function getPost2BroadcastsIdChatMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['broadcasts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2BroadcastsIdChatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].broadcasts(params).chat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2BroadcastsIdChat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2BroadcastsIdChatMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2BroadcastsIdChatMutesMutationKey() {
  return ['2', '/2/broadcasts/{id}/chat/mutes', 'POST'] as const
}

export function getPost2BroadcastsIdChatMutesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['broadcasts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2BroadcastsIdChatMutesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].broadcasts(params).chat.mutes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2BroadcastsIdChatMutes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2BroadcastsIdChatMutesMutationOptions<TError, TOnMutateResult>(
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

export function getDelete2BroadcastsIdChatMutesUserIdMutationKey() {
  return ['2', '/2/broadcasts/{id}/chat/mutes/{user_id}', 'DELETE'] as const
}

export function getDelete2BroadcastsIdChatMutesUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2BroadcastsIdChatMutesUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2']
        .broadcasts(params)
        .chat.mutes(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2BroadcastsIdChatMutesUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2BroadcastsIdChatMutesUserIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2BroadcastsIdChatMessageIdMutationKey() {
  return ['2', '/2/broadcasts/{id}/chat/{message_id}', 'DELETE'] as const
}

export function getDelete2BroadcastsIdChatMessageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2BroadcastsIdChatMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2']
        .broadcasts(params)
        .chat(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2BroadcastsIdChatMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2BroadcastsIdChatMessageIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPut2BroadcastsIdStateMutationKey() {
  return ['2', '/2/broadcasts/{id}/state', 'PUT'] as const
}

export function getPut2BroadcastsIdStateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['state']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['broadcasts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['state']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['state']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['state']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut2BroadcastsIdStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].broadcasts(params).state.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut2BroadcastsIdState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['state']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['state']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['state']['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['state']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut2BroadcastsIdStateMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2CallsMutationKey() {
  return ['2', '/2/calls', 'POST'] as const
}

export function getPost2CallsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['calls']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['2']['calls']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['calls']['post']>[0]
      options?: Parameters<(typeof client)['2']['calls']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2CallsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].calls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2Calls<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['calls']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['calls']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['calls']['post']>[0]
          options?: Parameters<(typeof client)['2']['calls']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2CallsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2CallsScheduledQueryKey(
  options?: Parameters<(typeof client)['2']['calls']['scheduled']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/calls/scheduled', keyArgs] as const
}

export function get2CallsScheduledQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['calls']['scheduled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['calls']['scheduled']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['calls']['scheduled']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['calls']['scheduled']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2CallsScheduledQueryKey>
  >({
    queryKey: get2CallsScheduledQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].calls.scheduled.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2CallsScheduled<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['calls']['scheduled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['calls']['scheduled']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['calls']['scheduled']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2CallsScheduledQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['calls']['scheduled']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2CallsScheduledQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2CallsScheduled<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['calls']['scheduled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['calls']['scheduled']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['calls']['scheduled']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2CallsScheduledQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['calls']['scheduled']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2CallsScheduledQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2CallsScheduledMutationKey() {
  return ['2', '/2/calls/scheduled', 'POST'] as const
}

export function getPost2CallsScheduledMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['calls']['scheduled']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['calls']['scheduled']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['calls']['scheduled']['post']>[0]
      options?: Parameters<(typeof client)['2']['calls']['scheduled']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2CallsScheduledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].calls.scheduled.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2CallsScheduled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['calls']['scheduled']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['calls']['scheduled']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['calls']['scheduled']['post']>[0]
          options?: Parameters<(typeof client)['2']['calls']['scheduled']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2CallsScheduledMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2CallsScheduledIdQueryKey(
  params: Parameters<(typeof client)['2']['calls']['scheduled']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/calls/scheduled/{id}', params, keyArgs] as const
}

export function get2CallsScheduledIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['calls']['scheduled']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2CallsScheduledIdQueryKey>
  >({
    queryKey: get2CallsScheduledIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].calls
        .scheduled(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2CallsScheduledId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['calls']['scheduled']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2CallsScheduledIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2CallsScheduledIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2CallsScheduledId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['calls']['scheduled']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2CallsScheduledIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2CallsScheduledIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPut2CallsScheduledIdMutationKey() {
  return ['2', '/2/calls/scheduled/{id}', 'PUT'] as const
}

export function getPut2CallsScheduledIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['calls']['scheduled']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut2CallsScheduledIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].calls.scheduled(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut2CallsScheduledId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['calls']['scheduled']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut2CallsScheduledIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2CallsScheduledIdMutationKey() {
  return ['2', '/2/calls/scheduled/{id}', 'DELETE'] as const
}

export function getDelete2CallsScheduledIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['calls']['scheduled']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2CallsScheduledIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].calls.scheduled(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2CallsScheduledId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['calls']['scheduled']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2CallsScheduledIdMutationOptions<TError, TOnMutateResult>(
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

export function getPost2CallsScheduledIdRsvpMutationKey() {
  return ['2', '/2/calls/scheduled/{id}/rsvp', 'POST'] as const
}

export function getPost2CallsScheduledIdRsvpMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['rsvp']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['calls']['scheduled']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['rsvp']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['rsvp']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['calls']['scheduled']>['rsvp']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2CallsScheduledIdRsvpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].calls.scheduled(params).rsvp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2CallsScheduledIdRsvp<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['rsvp']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['calls']['scheduled']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['rsvp']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['calls']['scheduled']>['rsvp']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['calls']['scheduled']>['rsvp']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2CallsScheduledIdRsvpMutationOptions<TError, TOnMutateResult>(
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

export function get2CallsIdQueryKey(
  params: Parameters<(typeof client)['2']['calls']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['calls']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/calls/{id}', params, keyArgs] as const
}

export function get2CallsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['calls']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['calls']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2CallsIdQueryKey>
  >({
    queryKey: get2CallsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .calls(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2CallsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['calls']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2CallsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['calls']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2CallsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2CallsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['calls']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2CallsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['calls']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2CallsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2CallsIdJoinMutationKey() {
  return ['2', '/2/calls/{id}/join', 'POST'] as const
}

export function getPost2CallsIdJoinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['calls']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['join']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['calls']>['join']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['calls']>['join']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2CallsIdJoinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].calls(params).join.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2CallsIdJoin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['calls']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['join']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['calls']>['join']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['calls']>['join']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2CallsIdJoinMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2CallsIdLeaveMutationKey() {
  return ['2', '/2/calls/{id}/leave', 'POST'] as const
}

export function getPost2CallsIdLeaveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['calls']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['leave']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2']['calls']>['leave']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['calls']>['leave']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2CallsIdLeaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].calls(params).leave.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2CallsIdLeave<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['calls']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['leave']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2']['calls']>['leave']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['calls']>['leave']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2CallsIdLeaveMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2ChatConversationsQueryKey(
  options?: Parameters<(typeof client)['2']['chat']['conversations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/chat/conversations', keyArgs] as const
}

export function get2ChatConversationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['chat']['conversations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['chat']['conversations']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['chat']['conversations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['chat']['conversations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ChatConversationsQueryKey>
  >({
    queryKey: get2ChatConversationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].chat.conversations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2ChatConversations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['chat']['conversations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['chat']['conversations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['chat']['conversations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ChatConversationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['chat']['conversations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2ChatConversationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2ChatConversations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['chat']['conversations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['chat']['conversations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['chat']['conversations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ChatConversationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['chat']['conversations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2ChatConversationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2ChatConversationsGroupMutationKey() {
  return ['2', '/2/chat/conversations/group', 'POST'] as const
}

export function getPost2ChatConversationsGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['chat']['conversations']['group']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['chat']['conversations']['group']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['chat']['conversations']['group']['post']>[0]
      options?: Parameters<(typeof client)['2']['chat']['conversations']['group']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat.conversations.group.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['chat']['conversations']['group']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['chat']['conversations']['group']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['chat']['conversations']['group']['post']>[0]
          options?: Parameters<(typeof client)['2']['chat']['conversations']['group']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2ChatConversationsGroupInitializeMutationKey() {
  return ['2', '/2/chat/conversations/group/initialize', 'POST'] as const
}

export function getPost2ChatConversationsGroupInitializeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['chat']['conversations']['group']['initialize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2']['chat']['conversations']['group']['initialize']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['2']['chat']['conversations']['group']['initialize']['post']
      >[0]
      options?: Parameters<
        (typeof client)['2']['chat']['conversations']['group']['initialize']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsGroupInitializeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat.conversations.group.initialize.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsGroupInitialize<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['chat']['conversations']['group']['initialize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['2']['chat']['conversations']['group']['initialize']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client)['2']['chat']['conversations']['group']['initialize']['post']
          >[0]
          options?: Parameters<
            (typeof client)['2']['chat']['conversations']['group']['initialize']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsGroupInitializeMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2ChatConversationsIdQueryKey(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/chat/conversations/{id}', params, keyArgs] as const
}

export function get2ChatConversationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ChatConversationsIdQueryKey>
  >({
    queryKey: get2ChatConversationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2ChatConversationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ChatConversationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2ChatConversationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2ChatConversationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ChatConversationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2ChatConversationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPut2ChatConversationsIdMutationKey() {
  return ['2', '/2/chat/conversations/{id}', 'PUT'] as const
}

export function getPut2ChatConversationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut2ChatConversationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat.conversations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut2ChatConversationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut2ChatConversationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDelete2ChatConversationsIdMutationKey() {
  return ['2', '/2/chat/conversations/{id}', 'DELETE'] as const
}

export function getDelete2ChatConversationsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2ChatConversationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat.conversations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2ChatConversationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2ChatConversationsIdMutationOptions<TError, TOnMutateResult>(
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

export function get2ChatConversationsIdAdminRequestsQueryKey(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/chat/conversations/{id}/admin_requests', params, keyArgs] as const
}

export function get2ChatConversationsIdAdminRequestsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ChatConversationsIdAdminRequestsQueryKey>
  >({
    queryKey: get2ChatConversationsIdAdminRequestsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .admin_requests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2ChatConversationsIdAdminRequests<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ChatConversationsIdAdminRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2ChatConversationsIdAdminRequestsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2ChatConversationsIdAdminRequests<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ChatConversationsIdAdminRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2ChatConversationsIdAdminRequestsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost2ChatConversationsIdAdminRequestsMutationKey() {
  return ['2', '/2/chat/conversations/{id}/admin_requests', 'POST'] as const
}

export function getPost2ChatConversationsIdAdminRequestsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsIdAdminRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .admin_requests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsIdAdminRequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsIdAdminRequestsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2ChatConversationsIdAdminRequestsUserIdApproveMutationKey() {
  return ['2', '/2/chat/conversations/{id}/admin_requests/{user_id}/approve', 'POST'] as const
}

export function getPost2ChatConversationsIdAdminRequestsUserIdApproveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
        >['approve']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
          >['approve']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
        >['approve']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
        >['approve']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsIdAdminRequestsUserIdApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .admin_requests(params2)
        .approve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsIdAdminRequestsUserIdApprove<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
        >['approve']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
              >['approve']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
            >['approve']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
            >['approve']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsIdAdminRequestsUserIdApproveMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2ChatConversationsIdAdminRequestsUserIdRejectMutationKey() {
  return ['2', '/2/chat/conversations/{id}/admin_requests/{user_id}/reject', 'POST'] as const
}

export function getPost2ChatConversationsIdAdminRequestsUserIdRejectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
        >['reject']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
          >['reject']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
        >['reject']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
        >['reject']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsIdAdminRequestsUserIdRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .admin_requests(params2)
        .reject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsIdAdminRequestsUserIdReject<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
        >['reject']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
              >['reject']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
            >['reject']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
            >['reject']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsIdAdminRequestsUserIdRejectMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPut2ChatConversationsIdAdminSettingsMutationKey() {
  return ['2', '/2/chat/conversations/{id}/admin_settings', 'PUT'] as const
}

export function getPut2ChatConversationsIdAdminSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['admin_settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admin_settings']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['admin_settings']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['admin_settings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut2ChatConversationsIdAdminSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .admin_settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut2ChatConversationsIdAdminSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['admin_settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['conversations']>['admin_settings']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admin_settings']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admin_settings']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut2ChatConversationsIdAdminSettingsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2ChatConversationsIdAdminsMutationKey() {
  return ['2', '/2/chat/conversations/{id}/admins', 'POST'] as const
}

export function getPost2ChatConversationsIdAdminsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsIdAdminsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .admins.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsIdAdmins<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsIdAdminsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2ChatConversationsIdAdminsRemoveMutationKey() {
  return ['2', '/2/chat/conversations/{id}/admins/remove', 'POST'] as const
}

export function getPost2ChatConversationsIdAdminsRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['remove']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['remove']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsIdAdminsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .admins.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsIdAdminsRemove<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['remove']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['remove']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['remove']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsIdAdminsRemoveMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2ChatConversationsIdArchiveMutationKey() {
  return ['2', '/2/chat/conversations/{id}/archive', 'POST'] as const
}

export function getPost2ChatConversationsIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsIdArchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsIdArchiveMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2ChatConversationsIdArchiveMutationKey() {
  return ['2', '/2/chat/conversations/{id}/archive', 'DELETE'] as const
}

export function getDelete2ChatConversationsIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2ChatConversationsIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .archive.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2ChatConversationsIdArchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2ChatConversationsIdArchiveMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2ChatConversationsIdDeleteMutationKey() {
  return ['2', '/2/chat/conversations/{id}/delete', 'POST'] as const
}

export function getPost2ChatConversationsIdDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['delete']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['delete']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsIdDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsIdDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['delete']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['delete']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['delete']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsIdDeleteMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2ChatConversationsIdEventsQueryKey(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2']['chat']['conversations']>['events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/chat/conversations/{id}/events', params, keyArgs] as const
}

export function get2ChatConversationsIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2']['chat']['conversations']>['events']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['events']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ChatConversationsIdEventsQueryKey>
  >({
    queryKey: get2ChatConversationsIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2ChatConversationsIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['events']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ChatConversationsIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2']['chat']['conversations']>['events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2ChatConversationsIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2ChatConversationsIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['events']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ChatConversationsIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2']['chat']['conversations']>['events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2ChatConversationsIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost2ChatConversationsIdInviteMutationKey() {
  return ['2', '/2/chat/conversations/{id}/invite', 'POST'] as const
}

export function getPost2ChatConversationsIdInviteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsIdInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .invite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsIdInvite<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsIdInviteMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2ChatConversationsIdInviteDisableMutationKey() {
  return ['2', '/2/chat/conversations/{id}/invite/disable', 'POST'] as const
}

export function getPost2ChatConversationsIdInviteDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['disable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['disable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsIdInviteDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .invite.disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsIdInviteDisable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['disable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['disable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['disable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['disable']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsIdInviteDisableMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2ChatConversationsIdInvitesTokenQueryKey(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/chat/conversations/{id}/invites/{token}', params, params2, keyArgs] as const
}

export function get2ChatConversationsIdInvitesTokenQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ChatConversationsIdInvitesTokenQueryKey>
  >({
    queryKey: get2ChatConversationsIdInvitesTokenQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .invites(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2ChatConversationsIdInvitesToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2']['chat']['conversations']>['invites']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ChatConversationsIdInvitesTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2ChatConversationsIdInvitesTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2ChatConversationsIdInvitesToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2']['chat']['conversations']>['invites']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ChatConversationsIdInvitesTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2ChatConversationsIdInvitesTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost2ChatConversationsIdJoinRequestsMutationKey() {
  return ['2', '/2/chat/conversations/{id}/join_requests', 'POST'] as const
}

export function getPost2ChatConversationsIdJoinRequestsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['join_requests']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2']['chat']['conversations']>['join_requests']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['join_requests']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['join_requests']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsIdJoinRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .join_requests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsIdJoinRequests<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['join_requests']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['conversations']>['join_requests']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['join_requests']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['join_requests']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsIdJoinRequestsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2ChatConversationsIdJoinRequestsRejectMutationKey() {
  return ['2', '/2/chat/conversations/{id}/join_requests/reject', 'POST'] as const
}

export function getPost2ChatConversationsIdJoinRequestsRejectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['join_requests']['reject']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2']['chat']['conversations']
          >['join_requests']['reject']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['join_requests']['reject']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['join_requests']['reject']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsIdJoinRequestsRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .join_requests.reject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsIdJoinRequestsReject<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['join_requests']['reject']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2']['chat']['conversations']
              >['join_requests']['reject']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client)['2']['chat']['conversations']
            >['join_requests']['reject']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client)['2']['chat']['conversations']
            >['join_requests']['reject']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsIdJoinRequestsRejectMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2ChatConversationsIdKeysMutationKey() {
  return ['2', '/2/chat/conversations/{id}/keys', 'POST'] as const
}

export function getPost2ChatConversationsIdKeysMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['keys']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['keys']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['keys']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['keys']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsIdKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat.conversations(params).keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsIdKeys<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['keys']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['keys']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['keys']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['keys']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsIdKeysMutationOptions<TError, TOnMutateResult>(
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

export function getPost2ChatConversationsIdMembersMutationKey() {
  return ['2', '/2/chat/conversations/{id}/members', 'POST'] as const
}

export function getPost2ChatConversationsIdMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['members']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['members']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['members']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['members']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['members']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['members']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['members']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['members']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsIdMembersMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2ChatConversationsIdMembersRemoveMutationKey() {
  return ['2', '/2/chat/conversations/{id}/members/remove', 'POST'] as const
}

export function getPost2ChatConversationsIdMembersRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['members']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2']['chat']['conversations']>['members']['remove']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['members']['remove']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['members']['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsIdMembersRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .members.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsIdMembersRemove<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['members']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['conversations']>['members']['remove']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['members']['remove']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['members']['remove']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsIdMembersRemoveMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPut2ChatConversationsIdMessageTtlMutationKey() {
  return ['2', '/2/chat/conversations/{id}/message_ttl', 'PUT'] as const
}

export function getPut2ChatConversationsIdMessageTtlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut2ChatConversationsIdMessageTtlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .message_ttl.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut2ChatConversationsIdMessageTtl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut2ChatConversationsIdMessageTtlMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2ChatConversationsIdMessageTtlRemoveMutationKey() {
  return ['2', '/2/chat/conversations/{id}/message_ttl/remove', 'POST'] as const
}

export function getPost2ChatConversationsIdMessageTtlRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['remove']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['remove']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsIdMessageTtlRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .message_ttl.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsIdMessageTtlRemove<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2']['chat']['conversations']
              >['message_ttl']['remove']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client)['2']['chat']['conversations']
            >['message_ttl']['remove']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client)['2']['chat']['conversations']
            >['message_ttl']['remove']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsIdMessageTtlRemoveMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2ChatConversationsIdMessagesMutationKey() {
  return ['2', '/2/chat/conversations/{id}/messages', 'POST'] as const
}

export function getPost2ChatConversationsIdMessagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsIdMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsIdMessagesMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2ChatConversationsIdMessagesDeleteMutationKey() {
  return ['2', '/2/chat/conversations/{id}/messages/delete', 'POST'] as const
}

export function getPost2ChatConversationsIdMessagesDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['delete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['delete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['delete']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsIdMessagesDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .messages.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsIdMessagesDelete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['delete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2']['chat']['conversations']
              >['messages']['delete']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['delete']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['delete']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsIdMessagesDeleteMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2ChatConversationsIdMuteMutationKey() {
  return ['2', '/2/chat/conversations/{id}/mute', 'POST'] as const
}

export function getPost2ChatConversationsIdMuteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['mute']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['mute']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['mute']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['mute']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsIdMuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat.conversations(params).mute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsIdMute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['mute']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['mute']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['mute']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['mute']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsIdMuteMutationOptions<TError, TOnMutateResult>(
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

export function get2ChatConversationsIdPinnedMessagesQueryKey(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2']['chat']['conversations']>['pinned_messages']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/chat/conversations/{id}/pinned_messages', params, keyArgs] as const
}

export function get2ChatConversationsIdPinnedMessagesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['pinned_messages']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['pinned_messages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2']['chat']['conversations']>['pinned_messages']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2']['chat']['conversations']>['pinned_messages']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ChatConversationsIdPinnedMessagesQueryKey>
  >({
    queryKey: get2ChatConversationsIdPinnedMessagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .pinned_messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2ChatConversationsIdPinnedMessages<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['pinned_messages']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['pinned_messages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['conversations']>['pinned_messages']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ChatConversationsIdPinnedMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2']['chat']['conversations']>['pinned_messages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2ChatConversationsIdPinnedMessagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2ChatConversationsIdPinnedMessages<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['pinned_messages']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['pinned_messages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['conversations']>['pinned_messages']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ChatConversationsIdPinnedMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2']['chat']['conversations']>['pinned_messages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2ChatConversationsIdPinnedMessagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost2ChatConversationsIdReadMutationKey() {
  return ['2', '/2/chat/conversations/{id}/read', 'POST'] as const
}

export function getPost2ChatConversationsIdReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['read']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['read']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['read']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsIdReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat.conversations(params).read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsIdRead<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['read']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['read']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['read']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsIdReadMutationOptions<TError, TOnMutateResult>(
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

export function getPut2ChatConversationsIdScreenCaptureMutationKey() {
  return ['2', '/2/chat/conversations/{id}/screen_capture', 'PUT'] as const
}

export function getPut2ChatConversationsIdScreenCaptureMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['screen_capture']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2']['chat']['conversations']>['screen_capture']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['screen_capture']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['screen_capture']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut2ChatConversationsIdScreenCaptureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .screen_capture.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut2ChatConversationsIdScreenCapture<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['screen_capture']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['conversations']>['screen_capture']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['screen_capture']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['screen_capture']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut2ChatConversationsIdScreenCaptureMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2ChatConversationsIdTypingMutationKey() {
  return ['2', '/2/chat/conversations/{id}/typing', 'POST'] as const
}

export function getPost2ChatConversationsIdTypingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['typing']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['typing']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['typing']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['typing']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsIdTypingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .typing.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsIdTyping<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['typing']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['typing']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['typing']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['typing']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsIdTypingMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2ChatConversationsIdUnarchiveMutationKey() {
  return ['2', '/2/chat/conversations/{id}/unarchive', 'POST'] as const
}

export function getPost2ChatConversationsIdUnarchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['unarchive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['unarchive']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['unarchive']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['unarchive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsIdUnarchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .unarchive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsIdUnarchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['unarchive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['conversations']>['unarchive']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['unarchive']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['unarchive']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsIdUnarchiveMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2ChatConversationsIdUnmuteMutationKey() {
  return ['2', '/2/chat/conversations/{id}/unmute', 'POST'] as const
}

export function getPost2ChatConversationsIdUnmuteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['unmute']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['unmute']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['unmute']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['unmute']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsIdUnmuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .unmute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsIdUnmute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['unmute']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['unmute']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['unmute']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['unmute']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsIdUnmuteMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2ChatConversationsIdUnreadMutationKey() {
  return ['2', '/2/chat/conversations/{id}/unread', 'POST'] as const
}

export function getPost2ChatConversationsIdUnreadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['unread']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['unread']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['unread']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['conversations']>['unread']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatConversationsIdUnreadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .conversations(params)
        .unread.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatConversationsIdUnread<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['unread']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['unread']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['unread']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['conversations']>['unread']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatConversationsIdUnreadMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2ChatMediaUploadInitializeMutationKey() {
  return ['2', '/2/chat/media/upload/initialize', 'POST'] as const
}

export function getPost2ChatMediaUploadInitializeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['chat']['media']['upload']['initialize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['chat']['media']['upload']['initialize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['chat']['media']['upload']['initialize']['post']>[0]
      options?: Parameters<(typeof client)['2']['chat']['media']['upload']['initialize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatMediaUploadInitializeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat.media.upload.initialize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatMediaUploadInitialize<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['chat']['media']['upload']['initialize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['2']['chat']['media']['upload']['initialize']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['chat']['media']['upload']['initialize']['post']>[0]
          options?: Parameters<
            (typeof client)['2']['chat']['media']['upload']['initialize']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatMediaUploadInitializeMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2ChatMediaUploadIdAppendMutationKey() {
  return ['2', '/2/chat/media/upload/{id}/append', 'POST'] as const
}

export function getPost2ChatMediaUploadIdAppendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['media']['upload']>['append']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['media']['upload']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['chat']['media']['upload']>['append']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2']['chat']['media']['upload']>['append']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['media']['upload']>['append']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatMediaUploadIdAppendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat.media.upload(params).append.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatMediaUploadIdAppend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['media']['upload']>['append']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['media']['upload']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['media']['upload']>['append']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['chat']['media']['upload']>['append']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['media']['upload']>['append']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatMediaUploadIdAppendMutationOptions<TError, TOnMutateResult>(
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

export function getPost2ChatMediaUploadIdFinalizeMutationKey() {
  return ['2', '/2/chat/media/upload/{id}/finalize', 'POST'] as const
}

export function getPost2ChatMediaUploadIdFinalizeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['media']['upload']>['finalize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['media']['upload']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['chat']['media']['upload']>['finalize']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2']['chat']['media']['upload']>['finalize']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['media']['upload']>['finalize']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatMediaUploadIdFinalizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat.media
        .upload(params)
        .finalize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatMediaUploadIdFinalize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['media']['upload']>['finalize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['media']['upload']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['media']['upload']>['finalize']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['chat']['media']['upload']>['finalize']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['media']['upload']>['finalize']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatMediaUploadIdFinalizeMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2ChatMediaIdMediaHashKeyQueryKey(
  params: Parameters<(typeof client)['2']['chat']['media']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['chat']['media']>>[0],
) {
  return ['2', '/2/chat/media/{id}/{media_hash_key}', params, params2] as const
}

export function get2ChatMediaIdMediaHashKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2']['chat']['media']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['chat']['media']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['media']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['chat']['media']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['2']['chat']['media']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2']['chat']['media']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ChatMediaIdMediaHashKeyQueryKey>
  >({
    queryKey: get2ChatMediaIdMediaHashKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].chat
        .media(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2ChatMediaIdMediaHashKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2']['chat']['media']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['chat']['media']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['media']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['chat']['media']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2']['chat']['media']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ChatMediaIdMediaHashKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['2']['chat']['media']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2ChatMediaIdMediaHashKeyQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2ChatMediaIdMediaHashKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2']['chat']['media']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['chat']['media']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['media']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['chat']['media']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2']['chat']['media']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ChatMediaIdMediaHashKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['2']['chat']['media']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2ChatMediaIdMediaHashKeyQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2ChatMessageRequestsQueryKey(
  options?: Parameters<(typeof client)['2']['chat']['message_requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/chat/message_requests', keyArgs] as const
}

export function get2ChatMessageRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['chat']['message_requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['chat']['message_requests']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['chat']['message_requests']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['chat']['message_requests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ChatMessageRequestsQueryKey>
  >({
    queryKey: get2ChatMessageRequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].chat.message_requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2ChatMessageRequests<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['chat']['message_requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['chat']['message_requests']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['chat']['message_requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ChatMessageRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['chat']['message_requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2ChatMessageRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2ChatMessageRequests<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['chat']['message_requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['chat']['message_requests']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['chat']['message_requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ChatMessageRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['chat']['message_requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2ChatMessageRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2ChatMessageRequestsIdQueryKey(
  params: Parameters<(typeof client)['2']['chat']['message_requests']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['chat']['message_requests']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/chat/message_requests/{id}', params, keyArgs] as const
}

export function get2ChatMessageRequestsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['message_requests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['message_requests']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['message_requests']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['chat']['message_requests']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['message_requests']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ChatMessageRequestsIdQueryKey>
  >({
    queryKey: get2ChatMessageRequestsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].chat
        .message_requests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2ChatMessageRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['message_requests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['message_requests']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['message_requests']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['message_requests']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ChatMessageRequestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['chat']['message_requests']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2ChatMessageRequestsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2ChatMessageRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['message_requests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['message_requests']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['message_requests']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['message_requests']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ChatMessageRequestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['chat']['message_requests']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2ChatMessageRequestsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost2ChatMessageRequestsIdAcceptMutationKey() {
  return ['2', '/2/chat/message_requests/{id}/accept', 'POST'] as const
}

export function getPost2ChatMessageRequestsIdAcceptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['message_requests']>['accept']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['chat']['message_requests']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['chat']['message_requests']>['accept']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2']['chat']['message_requests']>['accept']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['chat']['message_requests']>['accept']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ChatMessageRequestsIdAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat
        .message_requests(params)
        .accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ChatMessageRequestsIdAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['message_requests']>['accept']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['chat']['message_requests']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['message_requests']>['accept']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['2']['chat']['message_requests']>['accept']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['chat']['message_requests']>['accept']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ChatMessageRequestsIdAcceptMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2ChatSettingsQueryKey(
  options?: Parameters<(typeof client)['2']['chat']['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/chat/settings', keyArgs] as const
}

export function get2ChatSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['chat']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['chat']['settings']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['chat']['settings']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['chat']['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ChatSettingsQueryKey>
  >({
    queryKey: get2ChatSettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].chat.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2ChatSettings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['chat']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['chat']['settings']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['chat']['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ChatSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['chat']['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2ChatSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2ChatSettings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['chat']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['chat']['settings']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['chat']['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ChatSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['chat']['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2ChatSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPut2ChatSettingsMutationKey() {
  return ['2', '/2/chat/settings', 'PUT'] as const
}

export function getPut2ChatSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['chat']['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['chat']['settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['chat']['settings']['put']>[0]
      options?: Parameters<(typeof client)['2']['chat']['settings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut2ChatSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].chat.settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut2ChatSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['chat']['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['chat']['settings']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['chat']['settings']['put']>[0]
          options?: Parameters<(typeof client)['2']['chat']['settings']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut2ChatSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2CommunitiesSearchQueryKey(
  options: Parameters<(typeof client)['2']['communities']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/communities/search', keyArgs] as const
}

export function get2CommunitiesSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['communities']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['communities']['search']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['communities']['search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['communities']['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2CommunitiesSearchQueryKey>
  >({
    queryKey: get2CommunitiesSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].communities.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2CommunitiesSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['communities']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['communities']['search']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['communities']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2CommunitiesSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['communities']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2CommunitiesSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2CommunitiesSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['communities']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['communities']['search']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['communities']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2CommunitiesSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['communities']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2CommunitiesSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2CommunitiesIdQueryKey(
  params: Parameters<(typeof client)['2']['communities']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['communities']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/communities/{id}', params, keyArgs] as const
}

export function get2CommunitiesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['communities']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['communities']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['communities']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['communities']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['communities']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2CommunitiesIdQueryKey>
  >({
    queryKey: get2CommunitiesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .communities(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2CommunitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['communities']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['communities']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['communities']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['communities']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2CommunitiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['communities']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2CommunitiesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2CommunitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['communities']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['communities']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['communities']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['communities']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2CommunitiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['communities']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2CommunitiesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2ComplianceJobsQueryKey(
  options: Parameters<(typeof client)['2']['compliance']['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/compliance/jobs', keyArgs] as const
}

export function get2ComplianceJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['compliance']['jobs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ComplianceJobsQueryKey>
  >({
    queryKey: get2ComplianceJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].compliance.jobs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2ComplianceJobs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ComplianceJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['compliance']['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2ComplianceJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2ComplianceJobs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ComplianceJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['compliance']['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2ComplianceJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2ComplianceJobsMutationKey() {
  return ['2', '/2/compliance/jobs', 'POST'] as const
}

export function getPost2ComplianceJobsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['compliance']['jobs']['post']>[0]
      options?: Parameters<(typeof client)['2']['compliance']['jobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ComplianceJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].compliance.jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ComplianceJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['compliance']['jobs']['post']>[0]
          options?: Parameters<(typeof client)['2']['compliance']['jobs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ComplianceJobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2ComplianceJobsIdQueryKey(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/compliance/jobs/{id}', params, keyArgs] as const
}

export function get2ComplianceJobsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ComplianceJobsIdQueryKey>
  >({
    queryKey: get2ComplianceJobsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].compliance
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2ComplianceJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ComplianceJobsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2ComplianceJobsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2ComplianceJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ComplianceJobsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2ComplianceJobsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDelete2ComplianceJobsIdMutationKey() {
  return ['2', '/2/compliance/jobs/{id}', 'DELETE'] as const
}

export function getDelete2ComplianceJobsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['compliance']['jobs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2ComplianceJobsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].compliance.jobs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2ComplianceJobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2ComplianceJobsIdMutationOptions<TError, TOnMutateResult>(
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

export function get2ComplianceJobsIdDownloadQueryKey(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/compliance/jobs/{id}/download', params, keyArgs] as const
}

export function get2ComplianceJobsIdDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['download']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ComplianceJobsIdDownloadQueryKey>
  >({
    queryKey: get2ComplianceJobsIdDownloadQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].compliance
        .jobs(params)
        .download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2ComplianceJobsIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['download']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ComplianceJobsIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['2']['compliance']['jobs']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...get2ComplianceJobsIdDownloadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2ComplianceJobsIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['download']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ComplianceJobsIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['2']['compliance']['jobs']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...get2ComplianceJobsIdDownloadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPut2ComplianceJobsIdUploadMutationKey() {
  return ['2', '/2/compliance/jobs/{id}/upload', 'PUT'] as const
}

export function getPut2ComplianceJobsIdUploadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['upload']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['compliance']['jobs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['upload']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['upload']['put']>[0]
      options: Parameters<
        ReturnType<(typeof client)['2']['compliance']['jobs']>['upload']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut2ComplianceJobsIdUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].compliance.jobs(params).upload.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut2ComplianceJobsIdUpload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['upload']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['upload']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['compliance']['jobs']>['upload']['put']
          >[0]
          options: Parameters<
            ReturnType<(typeof client)['2']['compliance']['jobs']>['upload']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut2ComplianceJobsIdUploadMutationOptions<TError, TOnMutateResult>(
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

export function get2ConnectionsQueryKey(
  options?: Parameters<(typeof client)['2']['connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/connections', keyArgs] as const
}

export function get2ConnectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['connections']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['2']['connections']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['connections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ConnectionsQueryKey>
  >({
    queryKey: get2ConnectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2Connections<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['connections']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2ConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2Connections<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['connections']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2ConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDelete2ConnectionsMutationKey() {
  return ['2', '/2/connections', 'DELETE'] as const
}

export function getDelete2ConnectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['connections']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['connections']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['connections']['delete']>[0]
      options?: Parameters<(typeof client)['2']['connections']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2ConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].connections.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2Connections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['connections']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['connections']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['connections']['delete']>[0]
          options?: Parameters<(typeof client)['2']['connections']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2ConnectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2ConnectionsAllMutationKey() {
  return ['2', '/2/connections/all', 'DELETE'] as const
}

export function getDelete2ConnectionsAllMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['connections']['all']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['connections']['all']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['2']['connections']['all']['delete']>[0]
      options?: Parameters<(typeof client)['2']['connections']['all']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2ConnectionsAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].connections.all.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2ConnectionsAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['connections']['all']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['connections']['all']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['2']['connections']['all']['delete']>[0]
          options?: Parameters<(typeof client)['2']['connections']['all']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2ConnectionsAllMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2ConnectionsEndpointIdMutationKey() {
  return ['2', '/2/connections/{endpoint_id}', 'DELETE'] as const
}

export function getDelete2ConnectionsEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['connections']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['connections']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['connections']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2']['connections']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['connections']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2ConnectionsEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].connections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2ConnectionsEndpointId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['connections']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['connections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['connections']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2']['connections']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['connections']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2ConnectionsEndpointIdMutationOptions<TError, TOnMutateResult>(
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

export function getPost2DmConversationsMutationKey() {
  return ['2', '/2/dm_conversations', 'POST'] as const
}

export function getPost2DmConversationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['dm_conversations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['dm_conversations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['dm_conversations']['post']>[0]
      options?: Parameters<(typeof client)['2']['dm_conversations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2DmConversationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].dm_conversations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2DmConversations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['dm_conversations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['dm_conversations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['dm_conversations']['post']>[0]
          options?: Parameters<(typeof client)['2']['dm_conversations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2DmConversationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2DmConversationsMediaDmIdMediaIdResourceIdQueryKey(
  params: Parameters<(typeof client)['2']['dm_conversations']['media']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['dm_conversations']['media']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>>[0],
) {
  return [
    '2',
    '/2/dm_conversations/media/{dm_id}/{media_id}/{resource_id}',
    params,
    params2,
    params3,
  ] as const
}

export function get2DmConversationsMediaDmIdMediaIdResourceIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']['media']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['dm_conversations']['media']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2DmConversationsMediaDmIdMediaIdResourceIdQueryKey>
  >({
    queryKey: get2DmConversationsMediaDmIdMediaIdResourceIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].dm_conversations
        .media(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2DmConversationsMediaDmIdMediaIdResourceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']['media']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['dm_conversations']['media']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2DmConversationsMediaDmIdMediaIdResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2DmConversationsMediaDmIdMediaIdResourceIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2DmConversationsMediaDmIdMediaIdResourceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']['media']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['dm_conversations']['media']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2DmConversationsMediaDmIdMediaIdResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2DmConversationsMediaDmIdMediaIdResourceIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2DmConversationsWithParticipantIdDmEventsQueryKey(
  params: Parameters<(typeof client)['2']['dm_conversations']['with']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/dm_conversations/with/{participant_id}/dm_events', params, keyArgs] as const
}

export function get2DmConversationsWithParticipantIdDmEventsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']['with']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2DmConversationsWithParticipantIdDmEventsQueryKey>
  >({
    queryKey: get2DmConversationsWithParticipantIdDmEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].dm_conversations
        .with(params)
        .dm_events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2DmConversationsWithParticipantIdDmEvents<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']['with']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2DmConversationsWithParticipantIdDmEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2DmConversationsWithParticipantIdDmEventsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2DmConversationsWithParticipantIdDmEvents<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']['with']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2DmConversationsWithParticipantIdDmEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2DmConversationsWithParticipantIdDmEventsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost2DmConversationsWithParticipantIdMessagesMutationKey() {
  return ['2', '/2/dm_conversations/with/{participant_id}/messages', 'POST'] as const
}

export function getPost2DmConversationsWithParticipantIdMessagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['dm_conversations']['with']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2DmConversationsWithParticipantIdMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].dm_conversations
        .with(params)
        .messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2DmConversationsWithParticipantIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']['with']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2DmConversationsWithParticipantIdMessagesMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2DmConversationsDmConversationIdMessagesMutationKey() {
  return ['2', '/2/dm_conversations/{dm_conversation_id}/messages', 'POST'] as const
}

export function getPost2DmConversationsDmConversationIdMessagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['dm_conversations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2DmConversationsDmConversationIdMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2']
        .dm_conversations(params)
        .messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2DmConversationsDmConversationIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2DmConversationsDmConversationIdMessagesMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2DmConversationsIdDmEventsQueryKey(
  params: Parameters<(typeof client)['2']['dm_conversations']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/dm_conversations/{id}/dm_events', params, keyArgs] as const
}

export function get2DmConversationsIdDmEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2DmConversationsIdDmEventsQueryKey>
  >({
    queryKey: get2DmConversationsIdDmEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .dm_conversations(params)
        .dm_events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2DmConversationsIdDmEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2DmConversationsIdDmEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2DmConversationsIdDmEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2DmConversationsIdDmEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2DmConversationsIdDmEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2DmConversationsIdDmEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2DmEventsQueryKey(
  options?: Parameters<(typeof client)['2']['dm_events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/dm_events', keyArgs] as const
}

export function get2DmEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['2']['dm_events']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof get2DmEventsQueryKey>
  >({
    queryKey: get2DmEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].dm_events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2DmEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2DmEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['dm_events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2DmEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2DmEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2DmEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['dm_events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2DmEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2DmEventsEventIdQueryKey(
  params: Parameters<(typeof client)['2']['dm_events']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['dm_events']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/dm_events/{event_id}', params, keyArgs] as const
}

export function get2DmEventsEventIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_events']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_events']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['dm_events']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_events']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2DmEventsEventIdQueryKey>
  >({
    queryKey: get2DmEventsEventIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .dm_events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2DmEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_events']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_events']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_events']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2DmEventsEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['dm_events']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2DmEventsEventIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2DmEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_events']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_events']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_events']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2DmEventsEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['dm_events']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2DmEventsEventIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDelete2DmEventsEventIdMutationKey() {
  return ['2', '/2/dm_events/{event_id}', 'DELETE'] as const
}

export function getDelete2DmEventsEventIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_events']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['dm_events']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_events']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2']['dm_events']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['dm_events']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2DmEventsEventIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].dm_events(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2DmEventsEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_events']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['dm_events']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_events']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2']['dm_events']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['dm_events']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2DmEventsEventIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2LikesComplianceStreamQueryKey(
  options?: Parameters<(typeof client)['2']['likes']['compliance']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/likes/compliance/stream', keyArgs] as const
}

export function get2LikesComplianceStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['likes']['compliance']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['likes']['compliance']['stream']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['likes']['compliance']['stream']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['likes']['compliance']['stream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2LikesComplianceStreamQueryKey>
  >({
    queryKey: get2LikesComplianceStreamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].likes.compliance.stream.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2LikesComplianceStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['likes']['compliance']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['likes']['compliance']['stream']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['likes']['compliance']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2LikesComplianceStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['likes']['compliance']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2LikesComplianceStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2LikesComplianceStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['likes']['compliance']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['likes']['compliance']['stream']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['likes']['compliance']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2LikesComplianceStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['likes']['compliance']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2LikesComplianceStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2LikesFirehoseStreamQueryKey(
  options: Parameters<(typeof client)['2']['likes']['firehose']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/likes/firehose/stream', keyArgs] as const
}

export function get2LikesFirehoseStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['likes']['firehose']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['likes']['firehose']['stream']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['likes']['firehose']['stream']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['likes']['firehose']['stream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2LikesFirehoseStreamQueryKey>
  >({
    queryKey: get2LikesFirehoseStreamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].likes.firehose.stream.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2LikesFirehoseStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['likes']['firehose']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['likes']['firehose']['stream']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['likes']['firehose']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2LikesFirehoseStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['likes']['firehose']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2LikesFirehoseStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2LikesFirehoseStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['likes']['firehose']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['likes']['firehose']['stream']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['likes']['firehose']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2LikesFirehoseStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['likes']['firehose']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2LikesFirehoseStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2LikesSample10StreamQueryKey(
  options: Parameters<(typeof client)['2']['likes']['sample10']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/likes/sample10/stream', keyArgs] as const
}

export function get2LikesSample10StreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['likes']['sample10']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['likes']['sample10']['stream']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['likes']['sample10']['stream']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['likes']['sample10']['stream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2LikesSample10StreamQueryKey>
  >({
    queryKey: get2LikesSample10StreamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].likes.sample10.stream.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2LikesSample10Stream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['likes']['sample10']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['likes']['sample10']['stream']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['likes']['sample10']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2LikesSample10StreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['likes']['sample10']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2LikesSample10StreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2LikesSample10Stream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['likes']['sample10']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['likes']['sample10']['stream']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['likes']['sample10']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2LikesSample10StreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['likes']['sample10']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2LikesSample10StreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2ListsMutationKey() {
  return ['2', '/2/lists', 'POST'] as const
}

export function getPost2ListsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['lists']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['2']['lists']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['lists']['post']>[0]
      options?: Parameters<(typeof client)['2']['lists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].lists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2Lists<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['lists']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['lists']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['lists']['post']>[0]
          options?: Parameters<(typeof client)['2']['lists']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ListsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2ListsIdQueryKey(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['lists']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/lists/{id}', params, keyArgs] as const
}

export function get2ListsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['lists']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ListsIdQueryKey>
  >({
    queryKey: get2ListsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .lists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2ListsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ListsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2ListsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2ListsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ListsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2ListsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPut2ListsIdMutationKey() {
  return ['2', '/2/lists/{id}', 'PUT'] as const
}

export function getPut2ListsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['lists']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['lists']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['lists']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut2ListsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].lists(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut2ListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['lists']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['lists']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut2ListsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2ListsIdMutationKey() {
  return ['2', '/2/lists/{id}', 'DELETE'] as const
}

export function getDelete2ListsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['lists']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2']['lists']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['lists']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2ListsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].lists(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2ListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2']['lists']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['lists']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2ListsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2ListsIdFollowersQueryKey(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['lists']>['followers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/lists/{id}/followers', params, keyArgs] as const
}

export function get2ListsIdFollowersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['lists']>['followers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ListsIdFollowersQueryKey>
  >({
    queryKey: get2ListsIdFollowersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .lists(params)
        .followers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2ListsIdFollowers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ListsIdFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['followers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2ListsIdFollowersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2ListsIdFollowers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ListsIdFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['followers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2ListsIdFollowersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2ListsIdMembersQueryKey(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/lists/{id}/members', params, keyArgs] as const
}

export function get2ListsIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ListsIdMembersQueryKey>
  >({
    queryKey: get2ListsIdMembersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .lists(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2ListsIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ListsIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2ListsIdMembersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2ListsIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ListsIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2ListsIdMembersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2ListsIdMembersMutationKey() {
  return ['2', '/2/lists/{id}/members', 'POST'] as const
}

export function getPost2ListsIdMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['lists']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2ListsIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].lists(params).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2ListsIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2ListsIdMembersMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2ListsIdMembersUserIdMutationKey() {
  return ['2', '/2/lists/{id}/members/{user_id}', 'DELETE'] as const
}

export function getDelete2ListsIdMembersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['lists']>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2ListsIdMembersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].lists(params).members(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2ListsIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['lists']>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2ListsIdMembersUserIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function get2ListsIdTweetsQueryKey(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/lists/{id}/tweets', params, keyArgs] as const
}

export function get2ListsIdTweetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2ListsIdTweetsQueryKey>
  >({
    queryKey: get2ListsIdTweetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .lists(params)
        .tweets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2ListsIdTweets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ListsIdTweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2ListsIdTweetsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2ListsIdTweets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2ListsIdTweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2ListsIdTweetsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2MediaQueryKey(options: Parameters<(typeof client)['2']['media']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/media', keyArgs] as const
}

export function get2MediaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['media']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['2']['media']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['2']['media']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof get2MediaQueryKey>
  >({
    queryKey: get2MediaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].media.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2Media<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['media']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['2']['media']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof get2MediaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['media']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2MediaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2Media<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['media']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['2']['media']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof get2MediaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['media']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2MediaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2MediaAmplifyPostsMutationKey() {
  return ['2', '/2/media/amplify/posts', 'POST'] as const
}

export function getPost2MediaAmplifyPostsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['amplify']['posts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['amplify']['posts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['media']['amplify']['posts']['post']>[0]
      options?: Parameters<(typeof client)['2']['media']['amplify']['posts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2MediaAmplifyPostsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].media.amplify.posts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2MediaAmplifyPosts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['amplify']['posts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['media']['amplify']['posts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['media']['amplify']['posts']['post']>[0]
          options?: Parameters<(typeof client)['2']['media']['amplify']['posts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2MediaAmplifyPostsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2MediaAmplifyProgramsQueryKey() {
  return ['2', '/2/media/amplify/programs'] as const
}

export function get2MediaAmplifyProgramsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['media']['amplify']['programs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['amplify']['programs']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['media']['amplify']['programs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['amplify']['programs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2MediaAmplifyProgramsQueryKey>
  >({
    queryKey: get2MediaAmplifyProgramsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].media.amplify.programs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2MediaAmplifyPrograms<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['media']['amplify']['programs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['amplify']['programs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['media']['amplify']['programs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2MediaAmplifyProgramsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['media']['amplify']['programs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2MediaAmplifyProgramsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2MediaAmplifyPrograms<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['media']['amplify']['programs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['amplify']['programs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['media']['amplify']['programs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2MediaAmplifyProgramsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['media']['amplify']['programs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2MediaAmplifyProgramsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2MediaAmplifyProgramsProgramIdQueryKey(
  params: Parameters<(typeof client)['2']['media']['amplify']['programs']>[0],
) {
  return ['2', '/2/media/amplify/programs/{program_id}', params] as const
}

export function get2MediaAmplifyProgramsProgramIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['media']['amplify']['programs']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2MediaAmplifyProgramsProgramIdQueryKey>
  >({
    queryKey: get2MediaAmplifyProgramsProgramIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].media.amplify
        .programs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2MediaAmplifyProgramsProgramId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['media']['amplify']['programs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2MediaAmplifyProgramsProgramIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2MediaAmplifyProgramsProgramIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2MediaAmplifyProgramsProgramId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['media']['amplify']['programs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2MediaAmplifyProgramsProgramIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2MediaAmplifyProgramsProgramIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2MediaAmplifyProgramsProgramIdPostsQueryKey(
  params: Parameters<(typeof client)['2']['media']['amplify']['programs']>[0],
) {
  return ['2', '/2/media/amplify/programs/{program_id}/posts', params] as const
}

export function get2MediaAmplifyProgramsProgramIdPostsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['posts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['posts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['media']['amplify']['programs']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2']['media']['amplify']['programs']>['posts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['posts']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2MediaAmplifyProgramsProgramIdPostsQueryKey>
  >({
    queryKey: get2MediaAmplifyProgramsProgramIdPostsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].media.amplify
        .programs(params)
        .posts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2MediaAmplifyProgramsProgramIdPosts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['posts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['posts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['media']['amplify']['programs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['media']['amplify']['programs']>['posts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2MediaAmplifyProgramsProgramIdPostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2']['media']['amplify']['programs']>['posts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2MediaAmplifyProgramsProgramIdPostsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2MediaAmplifyProgramsProgramIdPosts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['posts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['posts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['media']['amplify']['programs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['media']['amplify']['programs']>['posts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2MediaAmplifyProgramsProgramIdPostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2']['media']['amplify']['programs']>['posts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2MediaAmplifyProgramsProgramIdPostsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2MediaAnalyticsQueryKey(
  options: Parameters<(typeof client)['2']['media']['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/media/analytics', keyArgs] as const
}

export function get2MediaAnalyticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['media']['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['analytics']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['media']['analytics']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['analytics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2MediaAnalyticsQueryKey>
  >({
    queryKey: get2MediaAnalyticsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].media.analytics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2MediaAnalytics<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['media']['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['analytics']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['media']['analytics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2MediaAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['media']['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2MediaAnalyticsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2MediaAnalytics<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['media']['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['analytics']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['media']['analytics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2MediaAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['media']['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2MediaAnalyticsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2MediaLibraryMutationKey() {
  return ['2', '/2/media/library', 'POST'] as const
}

export function getPost2MediaLibraryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['library']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['library']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['media']['library']['post']>[0]
      options?: Parameters<(typeof client)['2']['media']['library']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2MediaLibraryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].media.library.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2MediaLibrary<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['library']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['media']['library']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['media']['library']['post']>[0]
          options?: Parameters<(typeof client)['2']['media']['library']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2MediaLibraryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2MediaLibraryCategoriesQueryKey(
  options?: Parameters<(typeof client)['2']['media']['library']['categories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/media/library/categories', keyArgs] as const
}

export function get2MediaLibraryCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['media']['library']['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['library']['categories']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['media']['library']['categories']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['library']['categories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2MediaLibraryCategoriesQueryKey>
  >({
    queryKey: get2MediaLibraryCategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].media.library.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2MediaLibraryCategories<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['media']['library']['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['library']['categories']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['media']['library']['categories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2MediaLibraryCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['media']['library']['categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2MediaLibraryCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2MediaLibraryCategories<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['media']['library']['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['library']['categories']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['media']['library']['categories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2MediaLibraryCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['media']['library']['categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2MediaLibraryCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPut2MediaLibraryMediaKeyMutationKey() {
  return ['2', '/2/media/library/{media_key}', 'PUT'] as const
}

export function getPut2MediaLibraryMediaKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['media']['library']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['media']['library']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['media']['library']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['media']['library']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['media']['library']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut2MediaLibraryMediaKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].media.library(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut2MediaLibraryMediaKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['media']['library']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['media']['library']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['media']['library']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['media']['library']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['media']['library']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut2MediaLibraryMediaKeyMutationOptions<TError, TOnMutateResult>(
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

export function getDelete2MediaLibraryMediaKeyMutationKey() {
  return ['2', '/2/media/library/{media_key}', 'DELETE'] as const
}

export function getDelete2MediaLibraryMediaKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['media']['library']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['media']['library']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['media']['library']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['media']['library']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['media']['library']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2MediaLibraryMediaKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].media.library(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2MediaLibraryMediaKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['media']['library']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['media']['library']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['media']['library']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['media']['library']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['media']['library']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2MediaLibraryMediaKeyMutationOptions<TError, TOnMutateResult>(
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

export function getPost2MediaMetadataMutationKey() {
  return ['2', '/2/media/metadata', 'POST'] as const
}

export function getPost2MediaMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['metadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['media']['metadata']['post']>[0]
      options?: Parameters<(typeof client)['2']['media']['metadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2MediaMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].media.metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2MediaMetadata<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['media']['metadata']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['media']['metadata']['post']>[0]
          options?: Parameters<(typeof client)['2']['media']['metadata']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2MediaMetadataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2MediaSubtitlesMutationKey() {
  return ['2', '/2/media/subtitles', 'POST'] as const
}

export function getPost2MediaSubtitlesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['subtitles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['subtitles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['media']['subtitles']['post']>[0]
      options?: Parameters<(typeof client)['2']['media']['subtitles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2MediaSubtitlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].media.subtitles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2MediaSubtitles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['subtitles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['media']['subtitles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['media']['subtitles']['post']>[0]
          options?: Parameters<(typeof client)['2']['media']['subtitles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2MediaSubtitlesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2MediaSubtitlesMutationKey() {
  return ['2', '/2/media/subtitles', 'DELETE'] as const
}

export function getDelete2MediaSubtitlesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['subtitles']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['subtitles']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['media']['subtitles']['delete']>[0]
      options?: Parameters<(typeof client)['2']['media']['subtitles']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2MediaSubtitlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].media.subtitles.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2MediaSubtitles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['subtitles']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['media']['subtitles']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['media']['subtitles']['delete']>[0]
          options?: Parameters<(typeof client)['2']['media']['subtitles']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2MediaSubtitlesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2MediaUploadQueryKey(
  options: Parameters<(typeof client)['2']['media']['upload']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/media/upload', keyArgs] as const
}

export function get2MediaUploadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['media']['upload']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['upload']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['media']['upload']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['upload']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2MediaUploadQueryKey>
  >({
    queryKey: get2MediaUploadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].media.upload.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2MediaUpload<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['media']['upload']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['upload']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['media']['upload']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2MediaUploadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['media']['upload']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2MediaUploadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2MediaUpload<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['media']['upload']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['upload']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['media']['upload']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2MediaUploadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['media']['upload']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2MediaUploadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2MediaUploadMutationKey() {
  return ['2', '/2/media/upload', 'POST'] as const
}

export function getPost2MediaUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['media']['upload']['post']>[0]
      options?: Parameters<(typeof client)['2']['media']['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2MediaUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].media.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2MediaUpload<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['media']['upload']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['media']['upload']['post']>[0]
          options?: Parameters<(typeof client)['2']['media']['upload']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2MediaUploadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2MediaUploadInitializeMutationKey() {
  return ['2', '/2/media/upload/initialize', 'POST'] as const
}

export function getPost2MediaUploadInitializeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['upload']['initialize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['upload']['initialize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['media']['upload']['initialize']['post']>[0]
      options?: Parameters<(typeof client)['2']['media']['upload']['initialize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2MediaUploadInitializeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].media.upload.initialize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2MediaUploadInitialize<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['upload']['initialize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['media']['upload']['initialize']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['media']['upload']['initialize']['post']>[0]
          options?: Parameters<(typeof client)['2']['media']['upload']['initialize']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2MediaUploadInitializeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2MediaUploadIdAppendMutationKey() {
  return ['2', '/2/media/upload/{id}/append', 'POST'] as const
}

export function getPost2MediaUploadIdAppendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['media']['upload']>['append']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['media']['upload']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['media']['upload']>['append']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['media']['upload']>['append']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['media']['upload']>['append']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2MediaUploadIdAppendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].media.upload(params).append.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2MediaUploadIdAppend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['media']['upload']>['append']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['media']['upload']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['media']['upload']>['append']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['media']['upload']>['append']['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['media']['upload']>['append']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2MediaUploadIdAppendMutationOptions<TError, TOnMutateResult>(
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

export function getPost2MediaUploadIdFinalizeMutationKey() {
  return ['2', '/2/media/upload/{id}/finalize', 'POST'] as const
}

export function getPost2MediaUploadIdFinalizeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['media']['upload']>['finalize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['media']['upload']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['media']['upload']>['finalize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2']['media']['upload']>['finalize']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['media']['upload']>['finalize']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2MediaUploadIdFinalizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].media.upload(params).finalize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2MediaUploadIdFinalize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['media']['upload']>['finalize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['media']['upload']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['media']['upload']>['finalize']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['2']['media']['upload']>['finalize']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['media']['upload']>['finalize']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2MediaUploadIdFinalizeMutationOptions<TError, TOnMutateResult>(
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

export function get2MediaMediaKeyQueryKey(
  params: Parameters<(typeof client)['2']['media']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['media']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/media/{media_key}', params, keyArgs] as const
}

export function get2MediaMediaKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['media']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['media']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['media']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['media']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['media']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2MediaMediaKeyQueryKey>
  >({
    queryKey: get2MediaMediaKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .media(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2MediaMediaKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['media']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['media']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['media']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['media']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2MediaMediaKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['media']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2MediaMediaKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2MediaMediaKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['media']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['media']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['media']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['media']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2MediaMediaKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['media']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2MediaMediaKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2NewsSearchQueryKey(
  options: Parameters<(typeof client)['2']['news']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/news/search', keyArgs] as const
}

export function get2NewsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['news']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['news']['search']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['news']['search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['news']['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2NewsSearchQueryKey>
  >({
    queryKey: get2NewsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].news.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2NewsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['news']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['news']['search']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['news']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2NewsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['news']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2NewsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2NewsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['news']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['news']['search']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['news']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2NewsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['news']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2NewsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2NewsIdQueryKey(
  params: Parameters<(typeof client)['2']['news']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['news']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/news/{id}', params, keyArgs] as const
}

export function get2NewsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['news']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['news']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['news']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['news']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['news']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2NewsIdQueryKey>
  >({
    queryKey: get2NewsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .news(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2NewsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['news']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['news']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['news']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['news']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2NewsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['news']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2NewsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2NewsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['news']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['news']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['news']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['news']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2NewsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['news']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2NewsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2NotesMutationKey() {
  return ['2', '/2/notes', 'POST'] as const
}

export function getPost2NotesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['notes']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['2']['notes']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['notes']['post']>[0]
      options?: Parameters<(typeof client)['2']['notes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2NotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].notes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2Notes<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['notes']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['notes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['notes']['post']>[0]
          options?: Parameters<(typeof client)['2']['notes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2NotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2NotesEvaluateMutationKey() {
  return ['2', '/2/notes/evaluate', 'POST'] as const
}

export function getPost2NotesEvaluateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['notes']['evaluate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['notes']['evaluate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['notes']['evaluate']['post']>[0]
      options?: Parameters<(typeof client)['2']['notes']['evaluate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2NotesEvaluateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].notes.evaluate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2NotesEvaluate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['notes']['evaluate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['notes']['evaluate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['notes']['evaluate']['post']>[0]
          options?: Parameters<(typeof client)['2']['notes']['evaluate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2NotesEvaluateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2NotesSearchNotesWrittenQueryKey(
  options: Parameters<(typeof client)['2']['notes']['search']['notes_written']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/notes/search/notes_written', keyArgs] as const
}

export function get2NotesSearchNotesWrittenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['notes']['search']['notes_written']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['notes']['search']['notes_written']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['notes']['search']['notes_written']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['notes']['search']['notes_written']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2NotesSearchNotesWrittenQueryKey>
  >({
    queryKey: get2NotesSearchNotesWrittenQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].notes.search.notes_written.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2NotesSearchNotesWritten<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['notes']['search']['notes_written']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['notes']['search']['notes_written']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['notes']['search']['notes_written']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2NotesSearchNotesWrittenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['notes']['search']['notes_written']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2NotesSearchNotesWrittenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2NotesSearchNotesWritten<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['notes']['search']['notes_written']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['notes']['search']['notes_written']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['notes']['search']['notes_written']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2NotesSearchNotesWrittenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['notes']['search']['notes_written']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2NotesSearchNotesWrittenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2NotesSearchPostsEligibleForNotesQueryKey(
  options: Parameters<
    (typeof client)['2']['notes']['search']['posts_eligible_for_notes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/notes/search/posts_eligible_for_notes', keyArgs] as const
}

export function get2NotesSearchPostsEligibleForNotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['notes']['search']['posts_eligible_for_notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['notes']['search']['posts_eligible_for_notes']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['2']['notes']['search']['posts_eligible_for_notes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2']['notes']['search']['posts_eligible_for_notes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2NotesSearchPostsEligibleForNotesQueryKey>
  >({
    queryKey: get2NotesSearchPostsEligibleForNotesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].notes.search.posts_eligible_for_notes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2NotesSearchPostsEligibleForNotes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['notes']['search']['posts_eligible_for_notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['notes']['search']['posts_eligible_for_notes']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['2']['notes']['search']['posts_eligible_for_notes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2NotesSearchPostsEligibleForNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['2']['notes']['search']['posts_eligible_for_notes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...get2NotesSearchPostsEligibleForNotesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2NotesSearchPostsEligibleForNotes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['notes']['search']['posts_eligible_for_notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['notes']['search']['posts_eligible_for_notes']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['2']['notes']['search']['posts_eligible_for_notes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2NotesSearchPostsEligibleForNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['2']['notes']['search']['posts_eligible_for_notes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...get2NotesSearchPostsEligibleForNotesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDelete2NotesIdMutationKey() {
  return ['2', '/2/notes/{id}', 'DELETE'] as const
}

export function getDelete2NotesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['notes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['notes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['notes']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2']['notes']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['notes']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2NotesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].notes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2NotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['notes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['notes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['notes']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2']['notes']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['notes']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2NotesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2OpenapiJsonQueryKey() {
  return ['2', '/2/openapi.json'] as const
}

export function get2OpenapiJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['2']['openapi.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2OpenapiJsonQueryKey>
  >({
    queryKey: get2OpenapiJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']['openapi.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2OpenapiJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2OpenapiJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['openapi.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2OpenapiJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2OpenapiJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2OpenapiJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['openapi.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2OpenapiJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2PostsDraftsQueryKey(
  options?: Parameters<(typeof client)['2']['posts']['drafts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/posts/drafts', keyArgs] as const
}

export function get2PostsDraftsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['posts']['drafts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['posts']['drafts']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['posts']['drafts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['posts']['drafts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2PostsDraftsQueryKey>
  >({
    queryKey: get2PostsDraftsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].posts.drafts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2PostsDrafts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['posts']['drafts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['posts']['drafts']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['posts']['drafts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2PostsDraftsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['posts']['drafts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2PostsDraftsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2PostsDrafts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['posts']['drafts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['posts']['drafts']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['posts']['drafts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2PostsDraftsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['posts']['drafts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2PostsDraftsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2PostsDraftsMutationKey() {
  return ['2', '/2/posts/drafts', 'POST'] as const
}

export function getPost2PostsDraftsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['posts']['drafts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['posts']['drafts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['posts']['drafts']['post']>[0]
      options?: Parameters<(typeof client)['2']['posts']['drafts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2PostsDraftsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].posts.drafts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2PostsDrafts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['posts']['drafts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['posts']['drafts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['posts']['drafts']['post']>[0]
          options?: Parameters<(typeof client)['2']['posts']['drafts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2PostsDraftsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2PostsDraftsIdMutationKey() {
  return ['2', '/2/posts/drafts/{id}', 'DELETE'] as const
}

export function getDelete2PostsDraftsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['posts']['drafts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['posts']['drafts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['posts']['drafts']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2']['posts']['drafts']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['posts']['drafts']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2PostsDraftsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].posts.drafts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2PostsDraftsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['posts']['drafts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['posts']['drafts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['posts']['drafts']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2']['posts']['drafts']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['posts']['drafts']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2PostsDraftsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2RegionQueryKey() {
  return ['2', '/2/region'] as const
}

export function get2RegionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['region']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['region']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['2']['region']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['2']['region']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof get2RegionQueryKey>
  >({
    queryKey: get2RegionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].region.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2Region<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['region']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['region']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['region']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2RegionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['region']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2RegionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2Region<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['region']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['region']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['region']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2RegionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['region']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2RegionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2SourcesQueryKey() {
  return ['2', '/2/sources'] as const
}

export function get2SourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['sources']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['2']['sources']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['2']['sources']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof get2SourcesQueryKey>
  >({
    queryKey: get2SourcesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].sources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2Sources<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['sources']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['sources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['sources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2SourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2Sources<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['sources']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['sources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['sources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2SourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2SourcesMutationKey() {
  return ['2', '/2/sources', 'POST'] as const
}

export function getPost2SourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['sources']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['2']['sources']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['sources']['post']>[0]
      options?: Parameters<(typeof client)['2']['sources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2SourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].sources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2Sources<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['sources']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['sources']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['sources']['post']>[0]
          options?: Parameters<(typeof client)['2']['sources']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2SourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2SourcesIdQueryKey(params: Parameters<(typeof client)['2']['sources']>[0]) {
  return ['2', '/2/sources/{id}', params] as const
}

export function get2SourcesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['sources']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['sources']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2SourcesIdQueryKey>
  >({
    queryKey: get2SourcesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .sources(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2SourcesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['sources']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SourcesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['sources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2SourcesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2SourcesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['sources']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SourcesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['sources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2SourcesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPut2SourcesIdMutationKey() {
  return ['2', '/2/sources/{id}', 'PUT'] as const
}

export function getPut2SourcesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['sources']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['sources']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['sources']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut2SourcesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].sources(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut2SourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['sources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['sources']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['sources']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut2SourcesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2SourcesIdMutationKey() {
  return ['2', '/2/sources/{id}', 'DELETE'] as const
}

export function getDelete2SourcesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['sources']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2']['sources']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['sources']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2SourcesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].sources(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2SourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['sources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2']['sources']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['sources']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2SourcesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2SourcesIdStreamKeyQueryKey(
  params: Parameters<(typeof client)['2']['sources']>[0],
) {
  return ['2', '/2/sources/{id}/stream_key', params] as const
}

export function get2SourcesIdStreamKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['stream_key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['stream_key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['sources']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['sources']>['stream_key']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['stream_key']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2SourcesIdStreamKeyQueryKey>
  >({
    queryKey: get2SourcesIdStreamKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .sources(params)
        .stream_key.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2SourcesIdStreamKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['stream_key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['stream_key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['sources']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['stream_key']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SourcesIdStreamKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['sources']>['stream_key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2SourcesIdStreamKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2SourcesIdStreamKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['stream_key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['stream_key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['sources']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['stream_key']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SourcesIdStreamKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['sources']>['stream_key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2SourcesIdStreamKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2SpacesQueryKey(options: Parameters<(typeof client)['2']['spaces']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/spaces', keyArgs] as const
}

export function get2SpacesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['2']['spaces']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof get2SpacesQueryKey>
  >({
    queryKey: get2SpacesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].spaces.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2Spaces<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SpacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['spaces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2SpacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2Spaces<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SpacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['spaces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2SpacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2SpacesByCreatorIdsQueryKey(
  options: Parameters<(typeof client)['2']['spaces']['by']['creator_ids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/spaces/by/creator_ids', keyArgs] as const
}

export function get2SpacesByCreatorIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['spaces']['by']['creator_ids']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2SpacesByCreatorIdsQueryKey>
  >({
    queryKey: get2SpacesByCreatorIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].spaces.by.creator_ids.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2SpacesByCreatorIds<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SpacesByCreatorIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['spaces']['by']['creator_ids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2SpacesByCreatorIdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2SpacesByCreatorIds<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SpacesByCreatorIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['spaces']['by']['creator_ids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2SpacesByCreatorIdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2SpacesSearchQueryKey(
  options: Parameters<(typeof client)['2']['spaces']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/spaces/search', keyArgs] as const
}

export function get2SpacesSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['spaces']['search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2SpacesSearchQueryKey>
  >({
    queryKey: get2SpacesSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].spaces.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2SpacesSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SpacesSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['spaces']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2SpacesSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2SpacesSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SpacesSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['spaces']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2SpacesSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2SpacesIdQueryKey(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/spaces/{id}', params, keyArgs] as const
}

export function get2SpacesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2SpacesIdQueryKey>
  >({
    queryKey: get2SpacesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .spaces(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2SpacesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SpacesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2SpacesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2SpacesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SpacesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2SpacesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2SpacesIdBuyersQueryKey(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/spaces/{id}/buyers', params, keyArgs] as const
}

export function get2SpacesIdBuyersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2SpacesIdBuyersQueryKey>
  >({
    queryKey: get2SpacesIdBuyersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .spaces(params)
        .buyers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2SpacesIdBuyers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SpacesIdBuyersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2SpacesIdBuyersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2SpacesIdBuyers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SpacesIdBuyersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2SpacesIdBuyersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2SpacesIdTweetsQueryKey(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/spaces/{id}/tweets', params, keyArgs] as const
}

export function get2SpacesIdTweetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2SpacesIdTweetsQueryKey>
  >({
    queryKey: get2SpacesIdTweetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .spaces(params)
        .tweets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2SpacesIdTweets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SpacesIdTweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2SpacesIdTweetsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2SpacesIdTweets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2SpacesIdTweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2SpacesIdTweetsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2TrendsByWoeidWoeidQueryKey(
  params: Parameters<(typeof client)['2']['trends']['by']['woeid']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['trends']['by']['woeid']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/trends/by/woeid/{woeid}', params, keyArgs] as const
}

export function get2TrendsByWoeidWoeidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['trends']['by']['woeid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['trends']['by']['woeid']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['trends']['by']['woeid']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['trends']['by']['woeid']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['trends']['by']['woeid']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TrendsByWoeidWoeidQueryKey>
  >({
    queryKey: get2TrendsByWoeidWoeidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].trends.by
        .woeid(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2TrendsByWoeidWoeid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['trends']['by']['woeid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['trends']['by']['woeid']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['trends']['by']['woeid']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['trends']['by']['woeid']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TrendsByWoeidWoeidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['trends']['by']['woeid']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2TrendsByWoeidWoeidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2TrendsByWoeidWoeid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['trends']['by']['woeid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['trends']['by']['woeid']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['trends']['by']['woeid']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['trends']['by']['woeid']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TrendsByWoeidWoeidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['trends']['by']['woeid']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2TrendsByWoeidWoeidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2TrendsLocationsQueryKey(
  options?: Parameters<(typeof client)['2']['trends']['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/trends/locations', keyArgs] as const
}

export function get2TrendsLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['trends']['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['trends']['locations']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['trends']['locations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['trends']['locations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TrendsLocationsQueryKey>
  >({
    queryKey: get2TrendsLocationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].trends.locations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TrendsLocations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['trends']['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['trends']['locations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['trends']['locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TrendsLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['trends']['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2TrendsLocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TrendsLocations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['trends']['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['trends']['locations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['trends']['locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TrendsLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['trends']['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2TrendsLocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2TweetsQueryKey(options: Parameters<(typeof client)['2']['tweets']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets', keyArgs] as const
}

export function get2TweetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['2']['tweets']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsQueryKey>
  >({
    queryKey: get2TweetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2Tweets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2TweetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2Tweets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2TweetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2TweetsMutationKey() {
  return ['2', '/2/tweets', 'POST'] as const
}

export function getPost2TweetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['tweets']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['2']['tweets']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['tweets']['post']>[0]
      options?: Parameters<(typeof client)['2']['tweets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2TweetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].tweets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2Tweets<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['tweets']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['tweets']['post']>[0]
          options?: Parameters<(typeof client)['2']['tweets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2TweetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2TweetsAnalyticsQueryKey(
  options: Parameters<(typeof client)['2']['tweets']['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/analytics', keyArgs] as const
}

export function get2TweetsAnalyticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['analytics']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['tweets']['analytics']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['analytics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsAnalyticsQueryKey>
  >({
    queryKey: get2TweetsAnalyticsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.analytics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsAnalytics<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['analytics']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['analytics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2TweetsAnalyticsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsAnalytics<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['analytics']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['analytics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2TweetsAnalyticsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2TweetsComplianceStreamQueryKey(
  options: Parameters<(typeof client)['2']['tweets']['compliance']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/compliance/stream', keyArgs] as const
}

export function get2TweetsComplianceStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['tweets']['compliance']['stream']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsComplianceStreamQueryKey>
  >({
    queryKey: get2TweetsComplianceStreamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.compliance.stream.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsComplianceStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsComplianceStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['compliance']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2TweetsComplianceStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsComplianceStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsComplianceStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['compliance']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2TweetsComplianceStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2TweetsCountsAllQueryKey(
  options: Parameters<(typeof client)['2']['tweets']['counts']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/counts/all', keyArgs] as const
}

export function get2TweetsCountsAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['tweets']['counts']['all']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsCountsAllQueryKey>
  >({
    queryKey: get2TweetsCountsAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.counts.all.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsCountsAll<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsCountsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['counts']['all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2TweetsCountsAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsCountsAll<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsCountsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['counts']['all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2TweetsCountsAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2TweetsCountsRecentQueryKey(
  options: Parameters<(typeof client)['2']['tweets']['counts']['recent']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/counts/recent', keyArgs] as const
}

export function get2TweetsCountsRecentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['tweets']['counts']['recent']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsCountsRecentQueryKey>
  >({
    queryKey: get2TweetsCountsRecentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.counts.recent.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsCountsRecent<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsCountsRecentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['counts']['recent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2TweetsCountsRecentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsCountsRecent<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsCountsRecentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['counts']['recent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2TweetsCountsRecentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2TweetsFirehoseStreamQueryKey(
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/firehose/stream', keyArgs] as const
}

export function get2TweetsFirehoseStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsFirehoseStreamQueryKey>
  >({
    queryKey: get2TweetsFirehoseStreamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.firehose.stream.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsFirehoseStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsFirehoseStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2TweetsFirehoseStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsFirehoseStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsFirehoseStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2TweetsFirehoseStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2TweetsFirehoseStreamLangEnQueryKey(
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['lang']['en']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/firehose/stream/lang/en', keyArgs] as const
}

export function get2TweetsFirehoseStreamLangEnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['en']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['en']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['lang']['en']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['en']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsFirehoseStreamLangEnQueryKey>
  >({
    queryKey: get2TweetsFirehoseStreamLangEnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.firehose.stream.lang.en.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsFirehoseStreamLangEn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['en']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['en']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['en']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsFirehoseStreamLangEnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['2']['tweets']['firehose']['stream']['lang']['en']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...get2TweetsFirehoseStreamLangEnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2TweetsFirehoseStreamLangEn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['en']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['en']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['en']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsFirehoseStreamLangEnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['2']['tweets']['firehose']['stream']['lang']['en']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...get2TweetsFirehoseStreamLangEnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2TweetsFirehoseStreamLangJaQueryKey(
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ja']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/firehose/stream/lang/ja', keyArgs] as const
}

export function get2TweetsFirehoseStreamLangJaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ja']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ja']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ja']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ja']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsFirehoseStreamLangJaQueryKey>
  >({
    queryKey: get2TweetsFirehoseStreamLangJaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.firehose.stream.lang.ja.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsFirehoseStreamLangJa<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ja']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ja']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ja']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsFirehoseStreamLangJaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['2']['tweets']['firehose']['stream']['lang']['ja']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...get2TweetsFirehoseStreamLangJaQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2TweetsFirehoseStreamLangJa<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ja']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ja']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ja']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsFirehoseStreamLangJaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['2']['tweets']['firehose']['stream']['lang']['ja']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...get2TweetsFirehoseStreamLangJaQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2TweetsFirehoseStreamLangKoQueryKey(
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ko']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/firehose/stream/lang/ko', keyArgs] as const
}

export function get2TweetsFirehoseStreamLangKoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ko']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ko']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ko']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ko']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsFirehoseStreamLangKoQueryKey>
  >({
    queryKey: get2TweetsFirehoseStreamLangKoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.firehose.stream.lang.ko.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsFirehoseStreamLangKo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ko']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ko']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ko']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsFirehoseStreamLangKoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['2']['tweets']['firehose']['stream']['lang']['ko']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...get2TweetsFirehoseStreamLangKoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2TweetsFirehoseStreamLangKo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ko']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ko']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ko']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsFirehoseStreamLangKoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['2']['tweets']['firehose']['stream']['lang']['ko']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...get2TweetsFirehoseStreamLangKoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2TweetsFirehoseStreamLangPtQueryKey(
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['lang']['pt']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/firehose/stream/lang/pt', keyArgs] as const
}

export function get2TweetsFirehoseStreamLangPtQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['pt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['pt']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['lang']['pt']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['pt']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsFirehoseStreamLangPtQueryKey>
  >({
    queryKey: get2TweetsFirehoseStreamLangPtQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.firehose.stream.lang.pt.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsFirehoseStreamLangPt<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['pt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['pt']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['pt']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsFirehoseStreamLangPtQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['2']['tweets']['firehose']['stream']['lang']['pt']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...get2TweetsFirehoseStreamLangPtQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2TweetsFirehoseStreamLangPt<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['pt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['pt']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['pt']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsFirehoseStreamLangPtQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['2']['tweets']['firehose']['stream']['lang']['pt']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...get2TweetsFirehoseStreamLangPtQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2TweetsLabelStreamQueryKey(
  options?: Parameters<(typeof client)['2']['tweets']['label']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/label/stream', keyArgs] as const
}

export function get2TweetsLabelStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['tweets']['label']['stream']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsLabelStreamQueryKey>
  >({
    queryKey: get2TweetsLabelStreamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.label.stream.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsLabelStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsLabelStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['tweets']['label']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2TweetsLabelStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsLabelStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsLabelStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['tweets']['label']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2TweetsLabelStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2TweetsSampleStreamQueryKey(
  options?: Parameters<(typeof client)['2']['tweets']['sample']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/sample/stream', keyArgs] as const
}

export function get2TweetsSampleStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['tweets']['sample']['stream']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsSampleStreamQueryKey>
  >({
    queryKey: get2TweetsSampleStreamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.sample.stream.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsSampleStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSampleStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['tweets']['sample']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2TweetsSampleStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsSampleStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSampleStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['tweets']['sample']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2TweetsSampleStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2TweetsSample10StreamQueryKey(
  options: Parameters<(typeof client)['2']['tweets']['sample10']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/sample10/stream', keyArgs] as const
}

export function get2TweetsSample10StreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['tweets']['sample10']['stream']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsSample10StreamQueryKey>
  >({
    queryKey: get2TweetsSample10StreamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.sample10.stream.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsSample10Stream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSample10StreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['sample10']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2TweetsSample10StreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsSample10Stream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSample10StreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['sample10']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2TweetsSample10StreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2TweetsSearchAllQueryKey(
  options: Parameters<(typeof client)['2']['tweets']['search']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/search/all', keyArgs] as const
}

export function get2TweetsSearchAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['tweets']['search']['all']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsSearchAllQueryKey>
  >({
    queryKey: get2TweetsSearchAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.search.all.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsSearchAll<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSearchAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['search']['all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2TweetsSearchAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsSearchAll<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSearchAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['search']['all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2TweetsSearchAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2TweetsSearchRecentQueryKey(
  options: Parameters<(typeof client)['2']['tweets']['search']['recent']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/search/recent', keyArgs] as const
}

export function get2TweetsSearchRecentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['tweets']['search']['recent']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsSearchRecentQueryKey>
  >({
    queryKey: get2TweetsSearchRecentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.search.recent.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsSearchRecent<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSearchRecentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['search']['recent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2TweetsSearchRecentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsSearchRecent<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSearchRecentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['tweets']['search']['recent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2TweetsSearchRecentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2TweetsSearchStreamQueryKey(
  options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/search/stream', keyArgs] as const
}

export function get2TweetsSearchStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsSearchStreamQueryKey>
  >({
    queryKey: get2TweetsSearchStreamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.search.stream.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsSearchStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSearchStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2TweetsSearchStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsSearchStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSearchStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2TweetsSearchStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2TweetsSearchStreamRulesQueryKey(
  options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/search/stream/rules', keyArgs] as const
}

export function get2TweetsSearchStreamRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsSearchStreamRulesQueryKey>
  >({
    queryKey: get2TweetsSearchStreamRulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.search.stream.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsSearchStreamRules<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSearchStreamRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2TweetsSearchStreamRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsSearchStreamRules<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSearchStreamRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2TweetsSearchStreamRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2TweetsSearchStreamRulesMutationKey() {
  return ['2', '/2/tweets/search/stream/rules', 'POST'] as const
}

export function getPost2TweetsSearchStreamRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>[0]
      options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2TweetsSearchStreamRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].tweets.search.stream.rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2TweetsSearchStreamRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>[0]
          options?: Parameters<
            (typeof client)['2']['tweets']['search']['stream']['rules']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2TweetsSearchStreamRulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2TweetsSearchStreamRulesCountsQueryKey(
  options?: Parameters<
    (typeof client)['2']['tweets']['search']['stream']['rules']['counts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/search/stream/rules/counts', keyArgs] as const
}

export function get2TweetsSearchStreamRulesCountsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['counts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['counts']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client)['2']['tweets']['search']['stream']['rules']['counts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['counts']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsSearchStreamRulesCountsQueryKey>
  >({
    queryKey: get2TweetsSearchStreamRulesCountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.search.stream.rules.counts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsSearchStreamRulesCounts<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['counts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['counts']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['counts']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSearchStreamRulesCountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['2']['tweets']['search']['stream']['rules']['counts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2TweetsSearchStreamRulesCountsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2TweetsSearchStreamRulesCounts<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['counts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['counts']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['counts']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSearchStreamRulesCountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['2']['tweets']['search']['stream']['rules']['counts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2TweetsSearchStreamRulesCountsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2TweetsSearchWebhooksQueryKey() {
  return ['2', '/2/tweets/search/webhooks'] as const
}

export function get2TweetsSearchWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['tweets']['search']['webhooks']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsSearchWebhooksQueryKey>
  >({
    queryKey: get2TweetsSearchWebhooksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].tweets.search.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsSearchWebhooks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSearchWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['tweets']['search']['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2TweetsSearchWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsSearchWebhooks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsSearchWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['tweets']['search']['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2TweetsSearchWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2TweetsSearchWebhooksWebhookIdMutationKey() {
  return ['2', '/2/tweets/search/webhooks/{webhook_id}', 'POST'] as const
}

export function getPost2TweetsSearchWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['tweets']['search']['webhooks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2TweetsSearchWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].tweets.search.webhooks(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2TweetsSearchWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['tweets']['search']['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2TweetsSearchWebhooksWebhookIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2TweetsSearchWebhooksWebhookIdMutationKey() {
  return ['2', '/2/tweets/search/webhooks/{webhook_id}', 'DELETE'] as const
}

export function getDelete2TweetsSearchWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['tweets']['search']['webhooks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2TweetsSearchWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].tweets.search.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2TweetsSearchWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['tweets']['search']['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2TweetsSearchWebhooksWebhookIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2TweetsIdQueryKey(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/{id}', params, keyArgs] as const
}

export function get2TweetsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsIdQueryKey>
  >({
    queryKey: get2TweetsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .tweets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2TweetsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2TweetsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDelete2TweetsIdMutationKey() {
  return ['2', '/2/tweets/{id}', 'DELETE'] as const
}

export function getDelete2TweetsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['tweets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2']['tweets']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2TweetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].tweets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2TweetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2']['tweets']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2TweetsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2TweetsIdLikingUsersQueryKey(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/{id}/liking_users', params, keyArgs] as const
}

export function get2TweetsIdLikingUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsIdLikingUsersQueryKey>
  >({
    queryKey: get2TweetsIdLikingUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .tweets(params)
        .liking_users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsIdLikingUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsIdLikingUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2TweetsIdLikingUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2TweetsIdLikingUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsIdLikingUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2TweetsIdLikingUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2TweetsIdQuoteTweetsQueryKey(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/{id}/quote_tweets', params, keyArgs] as const
}

export function get2TweetsIdQuoteTweetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsIdQuoteTweetsQueryKey>
  >({
    queryKey: get2TweetsIdQuoteTweetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .tweets(params)
        .quote_tweets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsIdQuoteTweets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsIdQuoteTweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2TweetsIdQuoteTweetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2TweetsIdQuoteTweets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsIdQuoteTweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2TweetsIdQuoteTweetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2TweetsIdRetweetedByQueryKey(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/{id}/retweeted_by', params, keyArgs] as const
}

export function get2TweetsIdRetweetedByQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsIdRetweetedByQueryKey>
  >({
    queryKey: get2TweetsIdRetweetedByQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .tweets(params)
        .retweeted_by.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsIdRetweetedBy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsIdRetweetedByQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2TweetsIdRetweetedByQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2TweetsIdRetweetedBy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsIdRetweetedByQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2TweetsIdRetweetedByQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2TweetsIdRetweetsQueryKey(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['retweets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/{id}/retweets', params, keyArgs] as const
}

export function get2TweetsIdRetweetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['retweets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2TweetsIdRetweetsQueryKey>
  >({
    queryKey: get2TweetsIdRetweetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .tweets(params)
        .retweets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2TweetsIdRetweets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsIdRetweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['retweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2TweetsIdRetweetsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2TweetsIdRetweets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2TweetsIdRetweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['retweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2TweetsIdRetweetsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPut2TweetsTweetIdHiddenMutationKey() {
  return ['2', '/2/tweets/{tweet_id}/hidden', 'PUT'] as const
}

export function getPut2TweetsTweetIdHiddenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['tweets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut2TweetsTweetIdHiddenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].tweets(params).hidden.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut2TweetsTweetIdHidden<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut2TweetsTweetIdHiddenMutationOptions<TError, TOnMutateResult>(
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

export function get2UsageCreditsQueryKey() {
  return ['2', '/2/usage/credits'] as const
}

export function get2UsageCreditsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['usage']['credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['usage']['credits']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['usage']['credits']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['usage']['credits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsageCreditsQueryKey>
  >({
    queryKey: get2UsageCreditsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].usage.credits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2UsageCredits<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['usage']['credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['usage']['credits']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['usage']['credits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsageCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['usage']['credits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsageCreditsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsageCredits<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['usage']['credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['usage']['credits']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['usage']['credits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsageCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['usage']['credits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsageCreditsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsageTweetsQueryKey(
  options?: Parameters<(typeof client)['2']['usage']['tweets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/usage/tweets', keyArgs] as const
}

export function get2UsageTweetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['usage']['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['usage']['tweets']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['usage']['tweets']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['usage']['tweets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsageTweetsQueryKey>
  >({
    queryKey: get2UsageTweetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].usage.tweets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2UsageTweets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['usage']['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['usage']['tweets']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['usage']['tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsageTweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['usage']['tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsageTweetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsageTweets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['usage']['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['usage']['tweets']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['usage']['tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsageTweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['usage']['tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsageTweetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsersQueryKey(options: Parameters<(typeof client)['2']['users']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users', keyArgs] as const
}

export function get2UsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['2']['users']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['2']['users']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersQueryKey>
  >({
    queryKey: get2UsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2Users<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['2']['users']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2UsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2Users<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['2']['users']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2UsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsersByQueryKey(
  options: Parameters<(typeof client)['2']['users']['by']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/by', keyArgs] as const
}

export function get2UsersByQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['2']['users']['by']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersByQueryKey>
  >({
    queryKey: get2UsersByQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].users.by.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersBy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersByQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['users']['by']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2UsersByQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersBy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersByQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['users']['by']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2UsersByQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsersByUsernameUsernameQueryKey(
  params: Parameters<(typeof client)['2']['users']['by']['username']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/by/username/{username}', params, keyArgs] as const
}

export function get2UsersByUsernameUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']['by']['username']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersByUsernameUsernameQueryKey>
  >({
    queryKey: get2UsersByUsernameUsernameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].users.by
        .username(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersByUsernameUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']['by']['username']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersByUsernameUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2UsersByUsernameUsernameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2UsersByUsernameUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']['by']['username']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersByUsernameUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2UsersByUsernameUsernameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2UsersComplianceStreamQueryKey(
  options: Parameters<(typeof client)['2']['users']['compliance']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/compliance/stream', keyArgs] as const
}

export function get2UsersComplianceStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['users']['compliance']['stream']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersComplianceStreamQueryKey>
  >({
    queryKey: get2UsersComplianceStreamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].users.compliance.stream.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersComplianceStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersComplianceStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['users']['compliance']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2UsersComplianceStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersComplianceStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersComplianceStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['users']['compliance']['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2UsersComplianceStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsersMeQueryKey(
  options?: Parameters<(typeof client)['2']['users']['me']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/me', keyArgs] as const
}

export function get2UsersMeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['2']['users']['me']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersMeQueryKey>
  >({
    queryKey: get2UsersMeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersMe<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['users']['me']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersMe<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['users']['me']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsersMeFollowersQueryKey(
  options?: Parameters<(typeof client)['2']['users']['me']['followers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/me/followers', keyArgs] as const
}

export function get2UsersMeFollowersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['me']['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['me']['followers']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['users']['me']['followers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['me']['followers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersMeFollowersQueryKey>
  >({
    queryKey: get2UsersMeFollowersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].users.me.followers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersMeFollowers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['me']['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['me']['followers']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['users']['me']['followers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersMeFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['users']['me']['followers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersMeFollowersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersMeFollowers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['me']['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['me']['followers']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['users']['me']['followers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersMeFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['users']['me']['followers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersMeFollowersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsersMeFollowingQueryKey(
  options?: Parameters<(typeof client)['2']['users']['me']['following']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/me/following', keyArgs] as const
}

export function get2UsersMeFollowingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['me']['following']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['me']['following']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['users']['me']['following']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['me']['following']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersMeFollowingQueryKey>
  >({
    queryKey: get2UsersMeFollowingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].users.me.following.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersMeFollowing<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['me']['following']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['me']['following']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['users']['me']['following']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersMeFollowingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['users']['me']['following']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersMeFollowingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersMeFollowing<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['me']['following']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['me']['following']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['users']['me']['following']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersMeFollowingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['users']['me']['following']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersMeFollowingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsersPersonalizedTrendsQueryKey(
  options?: Parameters<(typeof client)['2']['users']['personalized_trends']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/personalized_trends', keyArgs] as const
}

export function get2UsersPersonalizedTrendsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['personalized_trends']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['personalized_trends']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['users']['personalized_trends']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['personalized_trends']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersPersonalizedTrendsQueryKey>
  >({
    queryKey: get2UsersPersonalizedTrendsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].users.personalized_trends.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersPersonalizedTrends<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['personalized_trends']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['personalized_trends']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['users']['personalized_trends']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersPersonalizedTrendsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['users']['personalized_trends']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersPersonalizedTrendsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersPersonalizedTrends<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['personalized_trends']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['personalized_trends']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['users']['personalized_trends']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersPersonalizedTrendsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['users']['personalized_trends']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersPersonalizedTrendsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsersPublicKeysQueryKey(
  options: Parameters<(typeof client)['2']['users']['public_keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/public_keys', keyArgs] as const
}

export function get2UsersPublicKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['public_keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['public_keys']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['users']['public_keys']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['public_keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersPublicKeysQueryKey>
  >({
    queryKey: get2UsersPublicKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].users.public_keys.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersPublicKeys<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['public_keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['public_keys']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['users']['public_keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersPublicKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['users']['public_keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2UsersPublicKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersPublicKeys<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['public_keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['public_keys']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['users']['public_keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersPublicKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['users']['public_keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2UsersPublicKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsersRepostsOfMeQueryKey(
  options?: Parameters<(typeof client)['2']['users']['reposts_of_me']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/reposts_of_me', keyArgs] as const
}

export function get2UsersRepostsOfMeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['reposts_of_me']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['reposts_of_me']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2']['users']['reposts_of_me']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['reposts_of_me']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersRepostsOfMeQueryKey>
  >({
    queryKey: get2UsersRepostsOfMeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].users.reposts_of_me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersRepostsOfMe<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['reposts_of_me']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['reposts_of_me']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['users']['reposts_of_me']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersRepostsOfMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['users']['reposts_of_me']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersRepostsOfMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersRepostsOfMe<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['reposts_of_me']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['reposts_of_me']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['users']['reposts_of_me']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersRepostsOfMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['users']['reposts_of_me']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersRepostsOfMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsersSearchQueryKey(
  options: Parameters<(typeof client)['2']['users']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/search', keyArgs] as const
}

export function get2UsersSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['search']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['2']['users']['search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersSearchQueryKey>
  >({
    queryKey: get2UsersSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].users.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['search']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['users']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['users']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get2UsersSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['users']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['search']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['users']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2']['users']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get2UsersSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsersIdQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}', params, keyArgs] as const
}

export function get2UsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdQueryKey>
  >({
    queryKey: get2UsersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsersIdAffiliatesQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['affiliates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/affiliates', params, keyArgs] as const
}

export function get2UsersIdAffiliatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['affiliates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['affiliates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['affiliates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['affiliates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdAffiliatesQueryKey>
  >({
    queryKey: get2UsersIdAffiliatesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .affiliates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdAffiliates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['affiliates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['affiliates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['affiliates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdAffiliatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['affiliates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersIdAffiliatesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersIdAffiliates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['affiliates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['affiliates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['affiliates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdAffiliatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['affiliates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersIdAffiliatesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsersIdBlockingQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/blocking', params, keyArgs] as const
}

export function get2UsersIdBlockingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdBlockingQueryKey>
  >({
    queryKey: get2UsersIdBlockingQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .blocking.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdBlocking<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdBlockingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersIdBlockingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersIdBlocking<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdBlockingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersIdBlockingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2UsersIdBlockingMutationKey() {
  return ['2', '/2/users/{id}/blocking', 'POST'] as const
}

export function getPost2UsersIdBlockingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2UsersIdBlockingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).blocking.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2UsersIdBlocking<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2UsersIdBlockingMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2UsersIdBookmarksQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/bookmarks', params, keyArgs] as const
}

export function get2UsersIdBookmarksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdBookmarksQueryKey>
  >({
    queryKey: get2UsersIdBookmarksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .bookmarks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdBookmarks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdBookmarksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersIdBookmarksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersIdBookmarks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdBookmarksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersIdBookmarksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2UsersIdBookmarksMutationKey() {
  return ['2', '/2/users/{id}/bookmarks', 'POST'] as const
}

export function getPost2UsersIdBookmarksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2UsersIdBookmarksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).bookmarks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2UsersIdBookmarks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2UsersIdBookmarksMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2UsersIdBookmarksFoldersQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/bookmarks/folders', params, keyArgs] as const
}

export function get2UsersIdBookmarksFoldersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdBookmarksFoldersQueryKey>
  >({
    queryKey: get2UsersIdBookmarksFoldersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .bookmarks.folders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdBookmarksFolders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdBookmarksFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2UsersIdBookmarksFoldersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2UsersIdBookmarksFolders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdBookmarksFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2UsersIdBookmarksFoldersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost2UsersIdBookmarksFoldersMutationKey() {
  return ['2', '/2/users/{id}/bookmarks/folders', 'POST'] as const
}

export function getPost2UsersIdBookmarksFoldersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2UsersIdBookmarksFoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).bookmarks.folders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2UsersIdBookmarksFolders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2UsersIdBookmarksFoldersMutationOptions<TError, TOnMutateResult>(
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

export function get2UsersIdBookmarksFoldersFolderIdQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/bookmarks/folders/{folder_id}', params, params2, keyArgs] as const
}

export function get2UsersIdBookmarksFoldersFolderIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdBookmarksFoldersFolderIdQueryKey>
  >({
    queryKey: get2UsersIdBookmarksFoldersFolderIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .bookmarks.folders(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdBookmarksFoldersFolderId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdBookmarksFoldersFolderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2UsersIdBookmarksFoldersFolderIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2UsersIdBookmarksFoldersFolderId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdBookmarksFoldersFolderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2UsersIdBookmarksFoldersFolderIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDelete2UsersIdBookmarksTweetIdMutationKey() {
  return ['2', '/2/users/{id}/bookmarks/{tweet_id}', 'DELETE'] as const
}

export function getDelete2UsersIdBookmarksTweetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2UsersIdBookmarksTweetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2']
        .users(params)
        .bookmarks(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2UsersIdBookmarksTweetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2UsersIdBookmarksTweetIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2UsersIdBroadcastsQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/broadcasts', params, keyArgs] as const
}

export function get2UsersIdBroadcastsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdBroadcastsQueryKey>
  >({
    queryKey: get2UsersIdBroadcastsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .broadcasts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdBroadcasts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdBroadcastsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersIdBroadcastsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersIdBroadcasts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdBroadcastsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersIdBroadcastsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2UsersIdBroadcastsMutationKey() {
  return ['2', '/2/users/{id}/broadcasts', 'POST'] as const
}

export function getPost2UsersIdBroadcastsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2UsersIdBroadcastsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).broadcasts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2UsersIdBroadcasts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2UsersIdBroadcastsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2UsersIdBroadcastsBroadcastIdQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']>[0],
) {
  return ['2', '/2/users/{id}/broadcasts/{broadcast_id}', params, params2] as const
}

export function get2UsersIdBroadcastsBroadcastIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdBroadcastsBroadcastIdQueryKey>
  >({
    queryKey: get2UsersIdBroadcastsBroadcastIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .broadcasts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdBroadcastsBroadcastId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdBroadcastsBroadcastIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2UsersIdBroadcastsBroadcastIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2UsersIdBroadcastsBroadcastId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdBroadcastsBroadcastIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2UsersIdBroadcastsBroadcastIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDelete2UsersIdBroadcastsBroadcastIdMutationKey() {
  return ['2', '/2/users/{id}/broadcasts/{broadcast_id}', 'DELETE'] as const
}

export function getDelete2UsersIdBroadcastsBroadcastIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2UsersIdBroadcastsBroadcastIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2']
        .users(params)
        .broadcasts(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2UsersIdBroadcastsBroadcastId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2UsersIdBroadcastsBroadcastIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPut2UsersIdBroadcastsBroadcastIdStateMutationKey() {
  return ['2', '/2/users/{id}/broadcasts/{broadcast_id}/state', 'PUT'] as const
}

export function getPut2UsersIdBroadcastsBroadcastIdStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['state']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['state']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['state']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['state']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut2UsersIdBroadcastsBroadcastIdStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2']
        .users(params)
        .broadcasts(params2)
        .state.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut2UsersIdBroadcastsBroadcastIdState<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['state']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['state']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['state']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['state']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut2UsersIdBroadcastsBroadcastIdStateMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2UsersIdDmBlockMutationKey() {
  return ['2', '/2/users/{id}/dm/block', 'POST'] as const
}

export function getPost2UsersIdDmBlockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['dm']['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['dm']['block']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2']['users']>['dm']['block']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['users']>['dm']['block']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2UsersIdDmBlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).dm.block.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2UsersIdDmBlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['dm']['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['dm']['block']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2']['users']>['dm']['block']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['users']>['dm']['block']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2UsersIdDmBlockMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2UsersIdDmUnblockMutationKey() {
  return ['2', '/2/users/{id}/dm/unblock', 'POST'] as const
}

export function getPost2UsersIdDmUnblockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['dm']['unblock']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['dm']['unblock']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2']['users']>['dm']['unblock']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['users']>['dm']['unblock']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2UsersIdDmUnblockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).dm.unblock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2UsersIdDmUnblock<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['dm']['unblock']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['dm']['unblock']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2']['users']>['dm']['unblock']['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['users']>['dm']['unblock']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2UsersIdDmUnblockMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2UsersIdFollowedListsQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/followed_lists', params, keyArgs] as const
}

export function get2UsersIdFollowedListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdFollowedListsQueryKey>
  >({
    queryKey: get2UsersIdFollowedListsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .followed_lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdFollowedLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdFollowedListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2UsersIdFollowedListsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2UsersIdFollowedLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdFollowedListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2UsersIdFollowedListsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost2UsersIdFollowedListsMutationKey() {
  return ['2', '/2/users/{id}/followed_lists', 'POST'] as const
}

export function getPost2UsersIdFollowedListsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2UsersIdFollowedListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).followed_lists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2UsersIdFollowedLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['2']['users']>['followed_lists']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2UsersIdFollowedListsMutationOptions<TError, TOnMutateResult>(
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

export function getDelete2UsersIdFollowedListsListIdMutationKey() {
  return ['2', '/2/users/{id}/followed_lists/{list_id}', 'DELETE'] as const
}

export function getDelete2UsersIdFollowedListsListIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2UsersIdFollowedListsListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2']
        .users(params)
        .followed_lists(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2UsersIdFollowedListsListId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2UsersIdFollowedListsListIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2UsersIdFollowersQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['followers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/followers', params, keyArgs] as const
}

export function get2UsersIdFollowersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['followers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdFollowersQueryKey>
  >({
    queryKey: get2UsersIdFollowersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .followers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdFollowers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['followers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersIdFollowersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersIdFollowers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['followers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersIdFollowersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsersIdFollowingQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['following']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/following', params, keyArgs] as const
}

export function get2UsersIdFollowingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['following']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdFollowingQueryKey>
  >({
    queryKey: get2UsersIdFollowingQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .following.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdFollowing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdFollowingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['following']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersIdFollowingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersIdFollowing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdFollowingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['following']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersIdFollowingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2UsersIdFollowingMutationKey() {
  return ['2', '/2/users/{id}/following', 'POST'] as const
}

export function getPost2UsersIdFollowingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['users']>['following']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['users']>['following']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2UsersIdFollowingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).following.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2UsersIdFollowing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['users']>['following']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['users']>['following']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2UsersIdFollowingMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2UsersIdLikedTweetsQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/liked_tweets', params, keyArgs] as const
}

export function get2UsersIdLikedTweetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdLikedTweetsQueryKey>
  >({
    queryKey: get2UsersIdLikedTweetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .liked_tweets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdLikedTweets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdLikedTweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2UsersIdLikedTweetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2UsersIdLikedTweets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdLikedTweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2UsersIdLikedTweetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost2UsersIdLikesMutationKey() {
  return ['2', '/2/users/{id}/likes', 'POST'] as const
}

export function getPost2UsersIdLikesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['users']>['likes']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['users']>['likes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2UsersIdLikesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).likes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2UsersIdLikes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['users']>['likes']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['users']>['likes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2UsersIdLikesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2UsersIdLikesTweetIdMutationKey() {
  return ['2', '/2/users/{id}/likes/{tweet_id}', 'DELETE'] as const
}

export function getDelete2UsersIdLikesTweetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['likes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2UsersIdLikesTweetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).likes(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2UsersIdLikesTweetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['likes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2UsersIdLikesTweetIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function get2UsersIdListMembershipsQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/list_memberships', params, keyArgs] as const
}

export function get2UsersIdListMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdListMembershipsQueryKey>
  >({
    queryKey: get2UsersIdListMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .list_memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdListMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdListMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2UsersIdListMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2UsersIdListMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdListMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2UsersIdListMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2UsersIdMentionsQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['mentions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/mentions', params, keyArgs] as const
}

export function get2UsersIdMentionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['mentions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdMentionsQueryKey>
  >({
    queryKey: get2UsersIdMentionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .mentions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdMentions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdMentionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['mentions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersIdMentionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersIdMentions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdMentionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['mentions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersIdMentionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsersIdMutingQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/muting', params, keyArgs] as const
}

export function get2UsersIdMutingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdMutingQueryKey>
  >({
    queryKey: get2UsersIdMutingQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .muting.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdMuting<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdMutingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersIdMutingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersIdMuting<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdMutingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersIdMutingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2UsersIdMutingMutationKey() {
  return ['2', '/2/users/{id}/muting', 'POST'] as const
}

export function getPost2UsersIdMutingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2UsersIdMutingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).muting.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2UsersIdMuting<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2UsersIdMutingMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2UsersIdOwnedListsQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/owned_lists', params, keyArgs] as const
}

export function get2UsersIdOwnedListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdOwnedListsQueryKey>
  >({
    queryKey: get2UsersIdOwnedListsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .owned_lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdOwnedLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdOwnedListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersIdOwnedListsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersIdOwnedLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdOwnedListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersIdOwnedListsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get2UsersIdPinnedListsQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/pinned_lists', params, keyArgs] as const
}

export function get2UsersIdPinnedListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdPinnedListsQueryKey>
  >({
    queryKey: get2UsersIdPinnedListsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .pinned_lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdPinnedLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdPinnedListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2UsersIdPinnedListsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2UsersIdPinnedLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdPinnedListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2UsersIdPinnedListsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost2UsersIdPinnedListsMutationKey() {
  return ['2', '/2/users/{id}/pinned_lists', 'POST'] as const
}

export function getPost2UsersIdPinnedListsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2UsersIdPinnedListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).pinned_lists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2UsersIdPinnedLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2UsersIdPinnedListsMutationOptions<TError, TOnMutateResult>(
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

export function getDelete2UsersIdPinnedListsListIdMutationKey() {
  return ['2', '/2/users/{id}/pinned_lists/{list_id}', 'DELETE'] as const
}

export function getDelete2UsersIdPinnedListsListIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2UsersIdPinnedListsListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2']
        .users(params)
        .pinned_lists(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2UsersIdPinnedListsListId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2UsersIdPinnedListsListIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2UsersIdPublicKeysQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['public_keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/public_keys', params, keyArgs] as const
}

export function get2UsersIdPublicKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['public_keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['public_keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['public_keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['public_keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdPublicKeysQueryKey>
  >({
    queryKey: get2UsersIdPublicKeysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .public_keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdPublicKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['public_keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['public_keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['public_keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdPublicKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['public_keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersIdPublicKeysQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersIdPublicKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['public_keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['public_keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['public_keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdPublicKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['public_keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersIdPublicKeysQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2UsersIdPublicKeysMutationKey() {
  return ['2', '/2/users/{id}/public_keys', 'POST'] as const
}

export function getPost2UsersIdPublicKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['public_keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['public_keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['users']>['public_keys']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['users']>['public_keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2UsersIdPublicKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).public_keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2UsersIdPublicKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['public_keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['public_keys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['users']>['public_keys']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['users']>['public_keys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2UsersIdPublicKeysMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2UsersIdRetweetsMutationKey() {
  return ['2', '/2/users/{id}/retweets', 'POST'] as const
}

export function getPost2UsersIdRetweetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2UsersIdRetweetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).retweets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2UsersIdRetweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2UsersIdRetweetsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2UsersIdRetweetsSourceTweetIdMutationKey() {
  return ['2', '/2/users/{id}/retweets/{source_tweet_id}', 'DELETE'] as const
}

export function getDelete2UsersIdRetweetsSourceTweetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2UsersIdRetweetsSourceTweetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2']
        .users(params)
        .retweets(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2UsersIdRetweetsSourceTweetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2UsersIdRetweetsSourceTweetIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2UsersIdSourcesQueryKey(params: Parameters<(typeof client)['2']['users']>[0]) {
  return ['2', '/2/users/{id}/sources', params] as const
}

export function get2UsersIdSourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['sources']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdSourcesQueryKey>
  >({
    queryKey: get2UsersIdSourcesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .sources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['sources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersIdSourcesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersIdSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['sources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersIdSourcesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2UsersIdSourcesMutationKey() {
  return ['2', '/2/users/{id}/sources', 'POST'] as const
}

export function getPost2UsersIdSourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2']['users']>['sources']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['users']>['sources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2UsersIdSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).sources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2UsersIdSources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2']['users']>['sources']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['users']>['sources']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2UsersIdSourcesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2UsersIdSourcesSourceIdQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['sources']>[0],
) {
  return ['2', '/2/users/{id}/sources/{source_id}', params, params2] as const
}

export function get2UsersIdSourcesSourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['sources']>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdSourcesSourceIdQueryKey>
  >({
    queryKey: get2UsersIdSourcesSourceIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .sources(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdSourcesSourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['sources']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdSourcesSourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2UsersIdSourcesSourceIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2UsersIdSourcesSourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['sources']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdSourcesSourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2UsersIdSourcesSourceIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPut2UsersIdSourcesSourceIdMutationKey() {
  return ['2', '/2/users/{id}/sources/{source_id}', 'PUT'] as const
}

export function getPut2UsersIdSourcesSourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['sources']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut2UsersIdSourcesSourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).sources(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut2UsersIdSourcesSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['sources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut2UsersIdSourcesSourceIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getDelete2UsersIdSourcesSourceIdMutationKey() {
  return ['2', '/2/users/{id}/sources/{source_id}', 'DELETE'] as const
}

export function getDelete2UsersIdSourcesSourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['sources']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2UsersIdSourcesSourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).sources(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2UsersIdSourcesSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['sources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2UsersIdSourcesSourceIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function get2UsersIdTimelinesReverseChronologicalQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/timelines/reverse_chronological', params, keyArgs] as const
}

export function get2UsersIdTimelinesReverseChronologicalQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdTimelinesReverseChronologicalQueryKey>
  >({
    queryKey: get2UsersIdTimelinesReverseChronologicalQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .timelines.reverse_chronological.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdTimelinesReverseChronological<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdTimelinesReverseChronologicalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get2UsersIdTimelinesReverseChronologicalQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense2UsersIdTimelinesReverseChronological<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdTimelinesReverseChronologicalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get2UsersIdTimelinesReverseChronologicalQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get2UsersIdTweetsQueryKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['tweets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/tweets', params, keyArgs] as const
}

export function get2UsersIdTweetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['tweets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get2UsersIdTweetsQueryKey>
  >({
    queryKey: get2UsersIdTweetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2']
        .users(params)
        .tweets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use2UsersIdTweets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdTweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2UsersIdTweetsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2UsersIdTweets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2UsersIdTweetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['tweets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2UsersIdTweetsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDelete2UsersSourceUserIdBlockingTargetUserIdMutationKey() {
  return ['2', '/2/users/{source_user_id}/blocking/{target_user_id}', 'DELETE'] as const
}

export function getDelete2UsersSourceUserIdBlockingTargetUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2UsersSourceUserIdBlockingTargetUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2']
        .users(params)
        .blocking(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2UsersSourceUserIdBlockingTargetUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2UsersSourceUserIdBlockingTargetUserIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2UsersSourceUserIdFollowingTargetUserIdMutationKey() {
  return ['2', '/2/users/{source_user_id}/following/{target_user_id}', 'DELETE'] as const
}

export function getDelete2UsersSourceUserIdFollowingTargetUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['following']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2UsersSourceUserIdFollowingTargetUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2']
        .users(params)
        .following(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2UsersSourceUserIdFollowingTargetUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['following']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2UsersSourceUserIdFollowingTargetUserIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2UsersSourceUserIdMutingTargetUserIdMutationKey() {
  return ['2', '/2/users/{source_user_id}/muting/{target_user_id}', 'DELETE'] as const
}

export function getDelete2UsersSourceUserIdMutingTargetUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['muting']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2UsersSourceUserIdMutingTargetUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].users(params).muting(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2UsersSourceUserIdMutingTargetUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['muting']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2UsersSourceUserIdMutingTargetUserIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get2WebhooksQueryKey(
  options?: Parameters<(typeof client)['2']['webhooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/webhooks', keyArgs] as const
}

export function get2WebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['webhooks']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['2']['webhooks']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['2']['webhooks']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof get2WebhooksQueryKey>
  >({
    queryKey: get2WebhooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2'].webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use2Webhooks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['webhooks']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2WebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get2WebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense2Webhooks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2']['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['webhooks']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get2WebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2']['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get2WebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost2WebhooksMutationKey() {
  return ['2', '/2/webhooks', 'POST'] as const
}

export function getPost2WebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['webhooks']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['2']['webhooks']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['webhooks']['post']>[0]
      options?: Parameters<(typeof client)['2']['webhooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2WebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2Webhooks<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['webhooks']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['webhooks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['webhooks']['post']>[0]
          options?: Parameters<(typeof client)['2']['webhooks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2WebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost2WebhooksReplayMutationKey() {
  return ['2', '/2/webhooks/replay', 'POST'] as const
}

export function getPost2WebhooksReplayMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['webhooks']['replay']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['webhooks']['replay']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2']['webhooks']['replay']['post']>[0]
      options?: Parameters<(typeof client)['2']['webhooks']['replay']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost2WebhooksReplayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].webhooks.replay.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost2WebhooksReplay<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['webhooks']['replay']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2']['webhooks']['replay']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2']['webhooks']['replay']['post']>[0]
          options?: Parameters<(typeof client)['2']['webhooks']['replay']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost2WebhooksReplayMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPut2WebhooksWebhookIdMutationKey() {
  return ['2', '/2/webhooks/{webhook_id}', 'PUT'] as const
}

export function getPut2WebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['webhooks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['webhooks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['webhooks']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2']['webhooks']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['webhooks']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut2WebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].webhooks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut2WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['webhooks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['webhooks']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2']['webhooks']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['webhooks']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut2WebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete2WebhooksWebhookIdMutationKey() {
  return ['2', '/2/webhooks/{webhook_id}', 'DELETE'] as const
}

export function getDelete2WebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['webhooks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2']['webhooks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2']['webhooks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2']['webhooks']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2']['webhooks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete2WebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2'].webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete2WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['webhooks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2']['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2']['webhooks']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2']['webhooks']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2']['webhooks']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete2WebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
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
