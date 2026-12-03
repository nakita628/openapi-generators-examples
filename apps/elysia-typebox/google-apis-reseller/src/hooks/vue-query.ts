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

export function getAppsKey() {
  return ['apps'] as const
}

export function getPostAppsResellerV1CustomersMutationKey() {
  return ['apps', '/apps/reseller/v1/customers', 'POST'] as const
}

export function getPostAppsResellerV1CustomersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apps.reseller.v1.customers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.apps.reseller.v1.customers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.apps.reseller.v1.customers.post>[0]
      options?: Parameters<typeof client.apps.reseller.v1.customers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsResellerV1CustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.reseller.v1.customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsResellerV1Customers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apps.reseller.v1.customers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.apps.reseller.v1.customers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.apps.reseller.v1.customers.post>[0]
            options?: Parameters<typeof client.apps.reseller.v1.customers.post>[1]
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
  const mutationDefaults = getPostAppsResellerV1CustomersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAppsResellerV1CustomersCustomerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>,
) {
  return ['apps', '/apps/reseller/v1/customers/{customerId}', toValue(params)] as const
}

export function getAppsResellerV1CustomersCustomerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsResellerV1CustomersCustomerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apps.reseller.v1
        .customers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsResellerV1CustomersCustomerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsResellerV1CustomersCustomerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsResellerV1CustomersCustomerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apps.reseller.v1
          .customers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAppsResellerV1CustomersCustomerIdMutationKey() {
  return ['apps', '/apps/reseller/v1/customers/{customerId}', 'PUT'] as const
}

export function getPutAppsResellerV1CustomersCustomerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppsResellerV1CustomersCustomerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.reseller.v1
        .customers(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAppsResellerV1CustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['put']>[1]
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
  const mutationDefaults = getPutAppsResellerV1CustomersCustomerIdMutationOptions<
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

export function getPatchAppsResellerV1CustomersCustomerIdMutationKey() {
  return ['apps', '/apps/reseller/v1/customers/{customerId}', 'PATCH'] as const
}

export function getPatchAppsResellerV1CustomersCustomerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAppsResellerV1CustomersCustomerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.reseller.v1
        .customers(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAppsResellerV1CustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['patch']>[1]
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
  const mutationDefaults = getPatchAppsResellerV1CustomersCustomerIdMutationOptions<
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

export function getPostAppsResellerV1CustomersCustomerIdSubscriptionsMutationKey() {
  return ['apps', '/apps/reseller/v1/customers/{customerId}/subscriptions', 'POST'] as const
}

export function getPostAppsResellerV1CustomersCustomerIdSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsResellerV1CustomersCustomerIdSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.reseller.v1
        .customers(toValue(params))
        .subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsResellerV1CustomersCustomerIdSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']['post']
            >[1]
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
  const mutationDefaults = getPostAppsResellerV1CustomersCustomerIdSubscriptionsMutationOptions<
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

export function getAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0]
  >,
) {
  return [
    'apps',
    '/apps/reseller/v1/customers/{customerId}/subscriptions/{subscriptionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apps.reseller.v1
        .customers(toValue(params))
        .subscriptions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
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
                  ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apps.reseller.v1
          .customers(toValue(params))
          .subscriptions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdMutationKey() {
  return [
    'apps',
    '/apps/reseller/v1/customers/{customerId}/subscriptions/{subscriptionId}',
    'DELETE',
  ] as const
}

export function getDeleteAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.reseller.v1
        .customers(toValue(params))
        .subscriptions(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
              >['delete']
            >[1]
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
  const mutationDefaults =
    getDeleteAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdMutationOptions<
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

export function getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdActivateMutationKey() {
  return [
    'apps',
    '/apps/reseller/v1/customers/{customerId}/subscriptions/{subscriptionId}/activate',
    'POST',
  ] as const
}

export function getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdActivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
        >['activate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
          >['activate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
        >['activate']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
        >['activate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.reseller.v1
        .customers(toValue(params))
        .subscriptions(toValue(params2))
        .activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdActivate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
        >['activate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
                >['activate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
              >['activate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
              >['activate']['post']
            >[1]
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
  const mutationDefaults =
    getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdActivateMutationOptions<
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

export function getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangePlanMutationKey() {
  return [
    'apps',
    '/apps/reseller/v1/customers/{customerId}/subscriptions/{subscriptionId}/changePlan',
    'POST',
  ] as const
}

export function getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangePlanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
        >['changePlan']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
          >['changePlan']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
        >['changePlan']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
        >['changePlan']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangePlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.reseller.v1
        .customers(toValue(params))
        .subscriptions(toValue(params2))
        .changePlan.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangePlan<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
        >['changePlan']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
                >['changePlan']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
              >['changePlan']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
              >['changePlan']['post']
            >[1]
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
  const mutationDefaults =
    getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangePlanMutationOptions<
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

export function getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeRenewalSettingsMutationKey() {
  return [
    'apps',
    '/apps/reseller/v1/customers/{customerId}/subscriptions/{subscriptionId}/changeRenewalSettings',
    'POST',
  ] as const
}

export function getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeRenewalSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
        >['changeRenewalSettings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
          >['changeRenewalSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
        >['changeRenewalSettings']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
        >['changeRenewalSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeRenewalSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.reseller.v1
        .customers(toValue(params))
        .subscriptions(toValue(params2))
        .changeRenewalSettings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeRenewalSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
        >['changeRenewalSettings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
                >['changeRenewalSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
              >['changeRenewalSettings']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
              >['changeRenewalSettings']['post']
            >[1]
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
  const mutationDefaults =
    getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeRenewalSettingsMutationOptions<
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

export function getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeSeatsMutationKey() {
  return [
    'apps',
    '/apps/reseller/v1/customers/{customerId}/subscriptions/{subscriptionId}/changeSeats',
    'POST',
  ] as const
}

export function getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeSeatsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
        >['changeSeats']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
          >['changeSeats']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
        >['changeSeats']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
        >['changeSeats']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeSeatsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.reseller.v1
        .customers(toValue(params))
        .subscriptions(toValue(params2))
        .changeSeats.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeSeats<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
        >['changeSeats']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
                >['changeSeats']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
              >['changeSeats']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
              >['changeSeats']['post']
            >[1]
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
  const mutationDefaults =
    getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeSeatsMutationOptions<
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

export function getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdStartPaidServiceMutationKey() {
  return [
    'apps',
    '/apps/reseller/v1/customers/{customerId}/subscriptions/{subscriptionId}/startPaidService',
    'POST',
  ] as const
}

export function getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdStartPaidServiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
        >['startPaidService']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
          >['startPaidService']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
        >['startPaidService']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
        >['startPaidService']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdStartPaidServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.reseller.v1
        .customers(toValue(params))
        .subscriptions(toValue(params2))
        .startPaidService.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdStartPaidService<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
        >['startPaidService']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
                >['startPaidService']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
              >['startPaidService']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
              >['startPaidService']['post']
            >[1]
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
  const mutationDefaults =
    getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdStartPaidServiceMutationOptions<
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

export function getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdSuspendMutationKey() {
  return [
    'apps',
    '/apps/reseller/v1/customers/{customerId}/subscriptions/{subscriptionId}/suspend',
    'POST',
  ] as const
}

export function getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdSuspendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
        >['suspend']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
          >['suspend']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
        >['suspend']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
        >['suspend']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdSuspendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.reseller.v1
        .customers(toValue(params))
        .subscriptions(toValue(params2))
        .suspend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdSuspend<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
        >['suspend']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.reseller.v1.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
                >['suspend']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
              >['suspend']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']
              >['suspend']['post']
            >[1]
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
  const mutationDefaults =
    getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdSuspendMutationOptions<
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

export function getAppsResellerV1ResellernotifyGetwatchdetailsQueryKey() {
  return ['apps', '/apps/reseller/v1/resellernotify/getwatchdetails'] as const
}

export function getAppsResellerV1ResellernotifyGetwatchdetailsQueryOptions(
  options?: Parameters<typeof client.apps.reseller.v1.resellernotify.getwatchdetails.get>[0],
) {
  return {
    queryKey: getAppsResellerV1ResellernotifyGetwatchdetailsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apps.reseller.v1.resellernotify.getwatchdetails.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppsResellerV1ResellernotifyGetwatchdetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.apps.reseller.v1.resellernotify.getwatchdetails.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apps.reseller.v1.resellernotify.getwatchdetails.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.apps.reseller.v1.resellernotify.getwatchdetails.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.apps.reseller.v1.resellernotify.getwatchdetails.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsResellerV1ResellernotifyGetwatchdetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apps.reseller.v1.resellernotify.getwatchdetails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppsResellerV1ResellernotifyGetwatchdetailsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apps.reseller.v1.resellernotify.getwatchdetails.get({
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

export function getPostAppsResellerV1ResellernotifyRegisterMutationKey() {
  return ['apps', '/apps/reseller/v1/resellernotify/register', 'POST'] as const
}

export function getPostAppsResellerV1ResellernotifyRegisterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apps.reseller.v1.resellernotify.register.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.apps.reseller.v1.resellernotify.register.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.apps.reseller.v1.resellernotify.register.post>[0]
      options?: Parameters<typeof client.apps.reseller.v1.resellernotify.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsResellerV1ResellernotifyRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.reseller.v1.resellernotify.register.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsResellerV1ResellernotifyRegister<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apps.reseller.v1.resellernotify.register.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.apps.reseller.v1.resellernotify.register.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.apps.reseller.v1.resellernotify.register.post>[0]
            options?: Parameters<typeof client.apps.reseller.v1.resellernotify.register.post>[1]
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
  const mutationDefaults = getPostAppsResellerV1ResellernotifyRegisterMutationOptions<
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

export function getPostAppsResellerV1ResellernotifyUnregisterMutationKey() {
  return ['apps', '/apps/reseller/v1/resellernotify/unregister', 'POST'] as const
}

export function getPostAppsResellerV1ResellernotifyUnregisterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apps.reseller.v1.resellernotify.unregister.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.apps.reseller.v1.resellernotify.unregister.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.apps.reseller.v1.resellernotify.unregister.post>[0]
      options?: Parameters<typeof client.apps.reseller.v1.resellernotify.unregister.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsResellerV1ResellernotifyUnregisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.reseller.v1.resellernotify.unregister.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsResellerV1ResellernotifyUnregister<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apps.reseller.v1.resellernotify.unregister.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.apps.reseller.v1.resellernotify.unregister.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.apps.reseller.v1.resellernotify.unregister.post>[0]
            options?: Parameters<typeof client.apps.reseller.v1.resellernotify.unregister.post>[1]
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
  const mutationDefaults = getPostAppsResellerV1ResellernotifyUnregisterMutationOptions<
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

export function getAppsResellerV1SubscriptionsQueryKey(
  options?: Parameters<typeof client.apps.reseller.v1.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/reseller/v1/subscriptions', keyArgs] as const
}

export function getAppsResellerV1SubscriptionsQueryOptions(
  options?: Parameters<typeof client.apps.reseller.v1.subscriptions.get>[0],
) {
  return {
    queryKey: getAppsResellerV1SubscriptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apps.reseller.v1.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppsResellerV1Subscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apps.reseller.v1.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apps.reseller.v1.subscriptions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.apps.reseller.v1.subscriptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.apps.reseller.v1.subscriptions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsResellerV1SubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apps.reseller.v1.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppsResellerV1SubscriptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apps.reseller.v1.subscriptions.get({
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
