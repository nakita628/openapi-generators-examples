import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAppsKey() {
  return ['apps'] as const
}

export function getPostAppsResellerV1CustomersKey() {
  return ['apps', '/apps/reseller/v1/customers', 'POST'] as const
}

export function usePostAppsResellerV1Customers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apps.reseller.v1.customers.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apps.reseller.v1.customers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.apps.reseller.v1.customers.post>[0]
      options?: Parameters<typeof client.apps.reseller.v1.customers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppsResellerV1CustomersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.apps.reseller.v1.customers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.apps.reseller.v1.customers.post>[0]
        options?: Parameters<typeof client.apps.reseller.v1.customers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.apps.reseller.v1.customers.post>[0]
            options?: Parameters<typeof client.apps.reseller.v1.customers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.apps.reseller.v1.customers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppsResellerV1CustomersCustomerIdKey(
  params: Parameters<typeof client.apps.reseller.v1.customers>[0],
) {
  return ['apps', '/apps/reseller/v1/customers/{customerId}', params] as const
}

export function useGetAppsResellerV1CustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps.reseller.v1.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsResellerV1CustomersCustomerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps.reseller.v1.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsResellerV1CustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps.reseller.v1.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsResellerV1CustomersCustomerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps.reseller.v1.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAppsResellerV1CustomersCustomerIdKey() {
  return ['apps', '/apps/reseller/v1/customers/{customerId}', 'PUT'] as const
}

export function usePutAppsResellerV1CustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps.reseller.v1.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppsResellerV1CustomersCustomerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.apps.reseller.v1
          .customers(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAppsResellerV1CustomersCustomerIdKey() {
  return ['apps', '/apps/reseller/v1/customers/{customerId}', 'PATCH'] as const
}

export function usePatchAppsResellerV1CustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps.reseller.v1.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAppsResellerV1CustomersCustomerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.apps.reseller.v1
          .customers(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppsResellerV1CustomersCustomerIdSubscriptionsKey() {
  return ['apps', '/apps/reseller/v1/customers/{customerId}/subscriptions', 'POST'] as const
}

export function usePostAppsResellerV1CustomersCustomerIdSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps.reseller.v1.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppsResellerV1CustomersCustomerIdSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apps.reseller.v1
          .customers(params)
          .subscriptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdKey(
  params: Parameters<typeof client.apps.reseller.v1.customers>[0],
  params2: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0],
) {
  return [
    'apps',
    '/apps/reseller/v1/customers/{customerId}/subscriptions/{subscriptionId}',
    params,
    params2,
  ] as const
}

export function useGetAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps.reseller.v1.customers>[0],
  params2: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps.reseller.v1
          .customers(params)
          .subscriptions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps.reseller.v1.customers>[0],
  params2: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps.reseller.v1
          .customers(params)
          .subscriptions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdKey() {
  return [
    'apps',
    '/apps/reseller/v1/customers/{customerId}/subscriptions/{subscriptionId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.apps.reseller.v1.customers>[0],
  params2: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.apps.reseller.v1
          .customers(params)
          .subscriptions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdActivateKey() {
  return [
    'apps',
    '/apps/reseller/v1/customers/{customerId}/subscriptions/{subscriptionId}/activate',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.apps.reseller.v1.customers>[0],
  params2: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.apps.reseller.v1
          .customers(params)
          .subscriptions(params2)
          .activate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangePlanKey() {
  return [
    'apps',
    '/apps/reseller/v1/customers/{customerId}/subscriptions/{subscriptionId}/changePlan',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.apps.reseller.v1.customers>[0],
  params2: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangePlanKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.apps.reseller.v1
          .customers(params)
          .subscriptions(params2)
          .changePlan.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeRenewalSettingsKey() {
  return [
    'apps',
    '/apps/reseller/v1/customers/{customerId}/subscriptions/{subscriptionId}/changeRenewalSettings',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.apps.reseller.v1.customers>[0],
  params2: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeRenewalSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.apps.reseller.v1
          .customers(params)
          .subscriptions(params2)
          .changeRenewalSettings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeSeatsKey() {
  return [
    'apps',
    '/apps/reseller/v1/customers/{customerId}/subscriptions/{subscriptionId}/changeSeats',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.apps.reseller.v1.customers>[0],
  params2: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeSeatsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.apps.reseller.v1
          .customers(params)
          .subscriptions(params2)
          .changeSeats.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdStartPaidServiceKey() {
  return [
    'apps',
    '/apps/reseller/v1/customers/{customerId}/subscriptions/{subscriptionId}/startPaidService',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.apps.reseller.v1.customers>[0],
  params2: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdStartPaidServiceKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.apps.reseller.v1
          .customers(params)
          .subscriptions(params2)
          .startPaidService.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdSuspendKey() {
  return [
    'apps',
    '/apps/reseller/v1/customers/{customerId}/subscriptions/{subscriptionId}/suspend',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.apps.reseller.v1.customers>[0],
  params2: Parameters<ReturnType<typeof client.apps.reseller.v1.customers>['subscriptions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdSuspendKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.apps.reseller.v1
          .customers(params)
          .subscriptions(params2)
          .suspend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppsResellerV1ResellernotifyGetwatchdetailsKey() {
  return ['apps', '/apps/reseller/v1/resellernotify/getwatchdetails'] as const
}

export function useGetAppsResellerV1ResellernotifyGetwatchdetails<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apps.reseller.v1.resellernotify.getwatchdetails.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apps.reseller.v1.resellernotify.getwatchdetails.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apps.reseller.v1.resellernotify.getwatchdetails.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsResellerV1ResellernotifyGetwatchdetailsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.apps.reseller.v1.resellernotify.getwatchdetails.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apps.reseller.v1.resellernotify.getwatchdetails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsResellerV1ResellernotifyGetwatchdetails<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apps.reseller.v1.resellernotify.getwatchdetails.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apps.reseller.v1.resellernotify.getwatchdetails.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apps.reseller.v1.resellernotify.getwatchdetails.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsResellerV1ResellernotifyGetwatchdetailsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.apps.reseller.v1.resellernotify.getwatchdetails.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apps.reseller.v1.resellernotify.getwatchdetails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppsResellerV1ResellernotifyRegisterKey() {
  return ['apps', '/apps/reseller/v1/resellernotify/register', 'POST'] as const
}

export function usePostAppsResellerV1ResellernotifyRegister<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apps.reseller.v1.resellernotify.register.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apps.reseller.v1.resellernotify.register.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.apps.reseller.v1.resellernotify.register.post>[0]
      options?: Parameters<typeof client.apps.reseller.v1.resellernotify.register.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppsResellerV1ResellernotifyRegisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.apps.reseller.v1.resellernotify.register.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.apps.reseller.v1.resellernotify.register.post>[0]
        options?: Parameters<typeof client.apps.reseller.v1.resellernotify.register.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.apps.reseller.v1.resellernotify.register.post>[0]
            options?: Parameters<typeof client.apps.reseller.v1.resellernotify.register.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.apps.reseller.v1.resellernotify.register.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppsResellerV1ResellernotifyUnregisterKey() {
  return ['apps', '/apps/reseller/v1/resellernotify/unregister', 'POST'] as const
}

export function usePostAppsResellerV1ResellernotifyUnregister<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apps.reseller.v1.resellernotify.unregister.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apps.reseller.v1.resellernotify.unregister.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.apps.reseller.v1.resellernotify.unregister.post>[0]
      options?: Parameters<typeof client.apps.reseller.v1.resellernotify.unregister.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppsResellerV1ResellernotifyUnregisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.apps.reseller.v1.resellernotify.unregister.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.apps.reseller.v1.resellernotify.unregister.post>[0]
        options?: Parameters<typeof client.apps.reseller.v1.resellernotify.unregister.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.apps.reseller.v1.resellernotify.unregister.post>[0]
            options?: Parameters<typeof client.apps.reseller.v1.resellernotify.unregister.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.apps.reseller.v1.resellernotify.unregister.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppsResellerV1SubscriptionsKey(
  options?: Parameters<typeof client.apps.reseller.v1.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/reseller/v1/subscriptions', keyArgs] as const
}

export function useGetAppsResellerV1Subscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apps.reseller.v1.subscriptions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apps.reseller.v1.subscriptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apps.reseller.v1.subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsResellerV1SubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.apps.reseller.v1.subscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps.reseller.v1.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsResellerV1Subscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apps.reseller.v1.subscriptions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apps.reseller.v1.subscriptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apps.reseller.v1.subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsResellerV1SubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.apps.reseller.v1.subscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps.reseller.v1.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
