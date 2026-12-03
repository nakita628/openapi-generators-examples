import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1SubscriptionsQueryKey(
  options?: Parameters<typeof client.v1.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/subscriptions', keyArgs] as const
}

export function getV1SubscriptionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.subscriptions.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.subscriptions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.subscriptions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1SubscriptionsQueryKey>
  >({
    queryKey: getV1SubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Subscriptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.subscriptions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.subscriptions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1SubscriptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.subscriptions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1SubscriptionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1SubscriptionsProductGroupsQueryKey() {
  return ['v1', '/v1/subscriptions/productGroups'] as const
}

export function getV1SubscriptionsProductGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.subscriptions.productGroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.subscriptions.productGroups.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.subscriptions.productGroups.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.subscriptions.productGroups.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SubscriptionsProductGroupsQueryKey>
  >({
    queryKey: getV1SubscriptionsProductGroupsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.subscriptions.productGroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1SubscriptionsProductGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.subscriptions.productGroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.subscriptions.productGroups.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.subscriptions.productGroups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1SubscriptionsProductGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.subscriptions.productGroups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1SubscriptionsProductGroupsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1SubscriptionsSubscriptionIdQueryKey(
  params: Parameters<typeof client.v1.subscriptions>[0],
) {
  return ['v1', '/v1/subscriptions/{subscriptionId}', params] as const
}

export function getV1SubscriptionsSubscriptionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.v1.subscriptions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SubscriptionsSubscriptionIdQueryKey>
  >({
    queryKey: getV1SubscriptionsSubscriptionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .subscriptions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1SubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.subscriptions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1SubscriptionsSubscriptionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.subscriptions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1SubscriptionsSubscriptionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteV1SubscriptionsSubscriptionIdMutationKey() {
  return ['v1', '/v1/subscriptions/{subscriptionId}', 'DELETE'] as const
}

export function getDeleteV1SubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.subscriptions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.subscriptions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1SubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.subscriptions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1SubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.subscriptions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.subscriptions>['delete']>[1]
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
    const mutationDefaults = getDeleteV1SubscriptionsSubscriptionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchV1SubscriptionsSubscriptionIdMutationKey() {
  return ['v1', '/v1/subscriptions/{subscriptionId}', 'PATCH'] as const
}

export function getPatchV1SubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.subscriptions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.subscriptions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1SubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.subscriptions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV1SubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.subscriptions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.subscriptions>['patch']>[1]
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
    const mutationDefaults = getPatchV1SubscriptionsSubscriptionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
