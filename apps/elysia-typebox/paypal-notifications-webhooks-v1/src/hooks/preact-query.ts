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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1NotificationsWebhooksQueryKey(
  options?: Parameters<typeof client.v1.notifications.webhooks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/notifications/webhooks', keyArgs] as const
}

export function getV1NotificationsWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.notifications.webhooks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.notifications.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.notifications.webhooks.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.notifications.webhooks.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1NotificationsWebhooksQueryKey>
  >({
    queryKey: getV1NotificationsWebhooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.notifications.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1NotificationsWebhooks<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.notifications.webhooks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.notifications.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.notifications.webhooks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NotificationsWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.notifications.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1NotificationsWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1NotificationsWebhooks<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.notifications.webhooks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.notifications.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.notifications.webhooks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NotificationsWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.notifications.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1NotificationsWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1NotificationsWebhooksMutationKey() {
  return ['v1', '/v1/notifications/webhooks', 'POST'] as const
}

export function getPostV1NotificationsWebhooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.notifications.webhooks.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.notifications.webhooks.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.notifications.webhooks.post>[0]
      options?: Parameters<typeof client.v1.notifications.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1NotificationsWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.notifications.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1NotificationsWebhooks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.notifications.webhooks.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.notifications.webhooks.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.notifications.webhooks.post>[0]
          options?: Parameters<typeof client.v1.notifications.webhooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1NotificationsWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1NotificationsWebhooksWebhookIdQueryKey(
  params: Parameters<typeof client.v1.notifications.webhooks>[0],
) {
  return ['v1', '/v1/notifications/webhooks/{webhook_id}', params] as const
}

export function getV1NotificationsWebhooksWebhookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.notifications.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1NotificationsWebhooksWebhookIdQueryKey>
  >({
    queryKey: getV1NotificationsWebhooksWebhookIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.notifications
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1NotificationsWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.notifications.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NotificationsWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1NotificationsWebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1NotificationsWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.notifications.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NotificationsWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1NotificationsWebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1NotificationsWebhooksWebhookIdMutationKey() {
  return ['v1', '/v1/notifications/webhooks/{webhook_id}', 'DELETE'] as const
}

export function getDeleteV1NotificationsWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.notifications.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1NotificationsWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.notifications.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1NotificationsWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.notifications.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1NotificationsWebhooksWebhookIdMutationOptions<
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

export function getPatchV1NotificationsWebhooksWebhookIdMutationKey() {
  return ['v1', '/v1/notifications/webhooks/{webhook_id}', 'PATCH'] as const
}

export function getPatchV1NotificationsWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.notifications.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1NotificationsWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.notifications.webhooks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1NotificationsWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.notifications.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1NotificationsWebhooksWebhookIdMutationOptions<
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

export function getV1NotificationsWebhooksWebhookIdEventTypesQueryKey(
  params: Parameters<typeof client.v1.notifications.webhooks>[0],
) {
  return ['v1', '/v1/notifications/webhooks/{webhook_id}/event-types', params] as const
}

export function getV1NotificationsWebhooksWebhookIdEventTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['event-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['event-types']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.notifications.webhooks>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.notifications.webhooks>['event-types']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['event-types']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1NotificationsWebhooksWebhookIdEventTypesQueryKey>
  >({
    queryKey: getV1NotificationsWebhooksWebhookIdEventTypesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.notifications
        .webhooks(params)
        ['event-types'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1NotificationsWebhooksWebhookIdEventTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['event-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['event-types']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.notifications.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['event-types']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NotificationsWebhooksWebhookIdEventTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.notifications.webhooks>['event-types']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1NotificationsWebhooksWebhookIdEventTypesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1NotificationsWebhooksWebhookIdEventTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['event-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['event-types']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.notifications.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['event-types']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NotificationsWebhooksWebhookIdEventTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.notifications.webhooks>['event-types']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1NotificationsWebhooksWebhookIdEventTypesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1NotificationsWebhooksLookupQueryKey() {
  return ['v1', '/v1/notifications/webhooks-lookup'] as const
}

export function getV1NotificationsWebhooksLookupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.notifications)['webhooks-lookup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1NotificationsWebhooksLookupQueryKey>
  >({
    queryKey: getV1NotificationsWebhooksLookupQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.notifications['webhooks-lookup'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1NotificationsWebhooksLookup<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NotificationsWebhooksLookupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.notifications)['webhooks-lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1NotificationsWebhooksLookupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1NotificationsWebhooksLookup<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NotificationsWebhooksLookupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.notifications)['webhooks-lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1NotificationsWebhooksLookupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1NotificationsWebhooksLookupMutationKey() {
  return ['v1', '/v1/notifications/webhooks-lookup', 'POST'] as const
}

export function getPostV1NotificationsWebhooksLookupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.v1.notifications)['webhooks-lookup']['post']>[0]
      options?: Parameters<(typeof client.v1.notifications)['webhooks-lookup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1NotificationsWebhooksLookupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.notifications['webhooks-lookup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1NotificationsWebhooksLookup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.v1.notifications)['webhooks-lookup']['post']>[0]
          options?: Parameters<(typeof client.v1.notifications)['webhooks-lookup']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1NotificationsWebhooksLookupMutationOptions<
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

export function getV1NotificationsWebhooksLookupWebhookLookupIdQueryKey(
  params: Parameters<(typeof client.v1.notifications)['webhooks-lookup']>[0],
) {
  return ['v1', '/v1/notifications/webhooks-lookup/{webhook_lookup_id}', params] as const
}

export function getV1NotificationsWebhooksLookupWebhookLookupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.notifications)['webhooks-lookup']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1NotificationsWebhooksLookupWebhookLookupIdQueryKey>
  >({
    queryKey: getV1NotificationsWebhooksLookupWebhookLookupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.notifications['webhooks-lookup'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1NotificationsWebhooksLookupWebhookLookupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.notifications)['webhooks-lookup']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NotificationsWebhooksLookupWebhookLookupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1NotificationsWebhooksLookupWebhookLookupIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1NotificationsWebhooksLookupWebhookLookupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.notifications)['webhooks-lookup']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NotificationsWebhooksLookupWebhookLookupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1NotificationsWebhooksLookupWebhookLookupIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1NotificationsWebhooksLookupWebhookLookupIdMutationKey() {
  return ['v1', '/v1/notifications/webhooks-lookup/{webhook_lookup_id}', 'DELETE'] as const
}

export function getDeleteV1NotificationsWebhooksLookupWebhookLookupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.notifications)['webhooks-lookup']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1NotificationsWebhooksLookupWebhookLookupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.notifications['webhooks-lookup'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1NotificationsWebhooksLookupWebhookLookupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.notifications)['webhooks-lookup']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['delete']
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
  const mutationDefaults = getDeleteV1NotificationsWebhooksLookupWebhookLookupIdMutationOptions<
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

export function getPostV1NotificationsVerifyWebhookSignatureMutationKey() {
  return ['v1', '/v1/notifications/verify-webhook-signature', 'POST'] as const
}

export function getPostV1NotificationsVerifyWebhookSignatureMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.notifications)['verify-webhook-signature']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.notifications)['verify-webhook-signature']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.notifications)['verify-webhook-signature']['post']>[0]
      options?: Parameters<(typeof client.v1.notifications)['verify-webhook-signature']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1NotificationsVerifyWebhookSignatureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.notifications['verify-webhook-signature'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1NotificationsVerifyWebhookSignature<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.notifications)['verify-webhook-signature']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.notifications)['verify-webhook-signature']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.notifications)['verify-webhook-signature']['post']>[0]
          options?: Parameters<
            (typeof client.v1.notifications)['verify-webhook-signature']['post']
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
  const mutationDefaults = getPostV1NotificationsVerifyWebhookSignatureMutationOptions<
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

export function getV1NotificationsWebhooksEventTypesQueryKey() {
  return ['v1', '/v1/notifications/webhooks-event-types'] as const
}

export function getV1NotificationsWebhooksEventTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-event-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-event-types']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.notifications)['webhooks-event-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-event-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1NotificationsWebhooksEventTypesQueryKey>
  >({
    queryKey: getV1NotificationsWebhooksEventTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.notifications['webhooks-event-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1NotificationsWebhooksEventTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-event-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-event-types']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-event-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NotificationsWebhooksEventTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.notifications)['webhooks-event-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1NotificationsWebhooksEventTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1NotificationsWebhooksEventTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-event-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-event-types']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-event-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NotificationsWebhooksEventTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.notifications)['webhooks-event-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1NotificationsWebhooksEventTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1NotificationsWebhooksEventsQueryKey(
  options?: Parameters<(typeof client.v1.notifications)['webhooks-events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/notifications/webhooks-events', keyArgs] as const
}

export function getV1NotificationsWebhooksEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-events']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.notifications)['webhooks-events']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1NotificationsWebhooksEventsQueryKey>
  >({
    queryKey: getV1NotificationsWebhooksEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.notifications['webhooks-events'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1NotificationsWebhooksEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-events']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NotificationsWebhooksEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.notifications)['webhooks-events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1NotificationsWebhooksEventsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1NotificationsWebhooksEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-events']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NotificationsWebhooksEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.notifications)['webhooks-events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1NotificationsWebhooksEventsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1NotificationsWebhooksEventsEventIdQueryKey(
  params: Parameters<(typeof client.v1.notifications)['webhooks-events']>[0],
) {
  return ['v1', '/v1/notifications/webhooks-events/{event_id}', params] as const
}

export function getV1NotificationsWebhooksEventsEventIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-events']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.notifications)['webhooks-events']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.notifications)['webhooks-events']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-events']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1NotificationsWebhooksEventsEventIdQueryKey>
  >({
    queryKey: getV1NotificationsWebhooksEventsEventIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.notifications['webhooks-events'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1NotificationsWebhooksEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-events']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.notifications)['webhooks-events']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-events']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NotificationsWebhooksEventsEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.notifications)['webhooks-events']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1NotificationsWebhooksEventsEventIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1NotificationsWebhooksEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-events']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.notifications)['webhooks-events']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-events']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NotificationsWebhooksEventsEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.notifications)['webhooks-events']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1NotificationsWebhooksEventsEventIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1NotificationsWebhooksEventsEventIdResendMutationKey() {
  return ['v1', '/v1/notifications/webhooks-events/{event_id}/resend', 'POST'] as const
}

export function getPostV1NotificationsWebhooksEventsEventIdResendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-events']>['resend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.notifications)['webhooks-events']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1.notifications)['webhooks-events']>['resend']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.notifications)['webhooks-events']>['resend']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.notifications)['webhooks-events']>['resend']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1NotificationsWebhooksEventsEventIdResendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.notifications['webhooks-events'](params).resend.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1NotificationsWebhooksEventsEventIdResend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-events']>['resend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.notifications)['webhooks-events']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.notifications)['webhooks-events']>['resend']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.notifications)['webhooks-events']>['resend']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.notifications)['webhooks-events']>['resend']['post']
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
  const mutationDefaults = getPostV1NotificationsWebhooksEventsEventIdResendMutationOptions<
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

export function getPostV1NotificationsSimulateEventMutationKey() {
  return ['v1', '/v1/notifications/simulate-event', 'POST'] as const
}

export function getPostV1NotificationsSimulateEventMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.notifications)['simulate-event']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.notifications)['simulate-event']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.notifications)['simulate-event']['post']>[0]
      options?: Parameters<(typeof client.v1.notifications)['simulate-event']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1NotificationsSimulateEventMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.notifications['simulate-event'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1NotificationsSimulateEvent<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.notifications)['simulate-event']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.notifications)['simulate-event']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.notifications)['simulate-event']['post']>[0]
          options?: Parameters<(typeof client.v1.notifications)['simulate-event']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1NotificationsSimulateEventMutationOptions<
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
