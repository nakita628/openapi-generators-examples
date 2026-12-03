import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1BillingPlansKey(
  options?: Parameters<typeof client.v1.billing.plans.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/billing/plans', keyArgs] as const
}

export function useGetV1BillingPlans<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.plans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.billing.plans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.billing.plans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BillingPlansKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.billing.plans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.billing.plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BillingPlans<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.plans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.billing.plans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.billing.plans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BillingPlansKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.billing.plans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.billing.plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1BillingPlansKey() {
  return ['v1', '/v1/billing/plans', 'POST'] as const
}

export function usePostV1BillingPlans<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.plans.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.billing.plans.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.billing.plans.post>[0]
      options?: Parameters<typeof client.v1.billing.plans.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BillingPlansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.billing.plans.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.billing.plans.post>[0]
        options?: Parameters<typeof client.v1.billing.plans.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.billing.plans.post>[0]
            options?: Parameters<typeof client.v1.billing.plans.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing.plans.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BillingPlansIdKey(params: Parameters<typeof client.v1.billing.plans>[0]) {
  return ['v1', '/v1/billing/plans/{id}', params] as const
}

export function useGetV1BillingPlansId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.billing.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.billing.plans>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BillingPlansIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.billing.plans(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BillingPlansId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.billing.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.billing.plans>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BillingPlansIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.billing.plans(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1BillingPlansIdKey() {
  return ['v1', '/v1/billing/plans/{id}', 'PATCH'] as const
}

export function usePatchV1BillingPlansId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.billing.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.billing.plans>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.billing.plans>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1BillingPlansIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.billing.plans>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.billing.plans>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.billing.plans>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.billing.plans>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing.plans(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1BillingPlansIdActivateKey() {
  return ['v1', '/v1/billing/plans/{id}/activate', 'POST'] as const
}

export function usePostV1BillingPlansIdActivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['activate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.billing.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['activate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.billing.plans>['activate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.billing.plans>['activate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BillingPlansIdActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['activate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.billing.plans>['activate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.billing.plans>['activate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.billing.plans>['activate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.billing.plans>['activate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing
          .plans(params)
          .activate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1BillingPlansIdDeactivateKey() {
  return ['v1', '/v1/billing/plans/{id}/deactivate', 'POST'] as const
}

export function usePostV1BillingPlansIdDeactivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['deactivate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.billing.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['deactivate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.billing.plans>['deactivate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.billing.plans>['deactivate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BillingPlansIdDeactivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['deactivate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.billing.plans>['deactivate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.billing.plans>['deactivate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.billing.plans>['deactivate']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.billing.plans>['deactivate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing
          .plans(params)
          .deactivate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1BillingPlansIdUpdatePricingSchemesKey() {
  return ['v1', '/v1/billing/plans/{id}/update-pricing-schemes', 'POST'] as const
}

export function usePostV1BillingPlansIdUpdatePricingSchemes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.billing.plans>['update-pricing-schemes']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.billing.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.billing.plans>['update-pricing-schemes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.billing.plans>['update-pricing-schemes']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.billing.plans>['update-pricing-schemes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BillingPlansIdUpdatePricingSchemesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.billing.plans>['update-pricing-schemes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.billing.plans>['update-pricing-schemes']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.billing.plans>['update-pricing-schemes']['post']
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
              ReturnType<typeof client.v1.billing.plans>['update-pricing-schemes']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.billing.plans>['update-pricing-schemes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing
          .plans(params)
          ['update-pricing-schemes'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1BillingSubscriptionsKey() {
  return ['v1', '/v1/billing/subscriptions', 'POST'] as const
}

export function usePostV1BillingSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.subscriptions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.billing.subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.billing.subscriptions.post>[0]
      options?: Parameters<typeof client.v1.billing.subscriptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BillingSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.billing.subscriptions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.billing.subscriptions.post>[0]
        options?: Parameters<typeof client.v1.billing.subscriptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.billing.subscriptions.post>[0]
            options?: Parameters<typeof client.v1.billing.subscriptions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing.subscriptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BillingSubscriptionsIdKey(
  params: Parameters<typeof client.v1.billing.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/billing/subscriptions/{id}', params, keyArgs] as const
}

export function useGetV1BillingSubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.billing.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BillingSubscriptionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.billing.subscriptions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BillingSubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.billing.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BillingSubscriptionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.billing.subscriptions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1BillingSubscriptionsIdKey() {
  return ['v1', '/v1/billing/subscriptions/{id}', 'PATCH'] as const
}

export function usePatchV1BillingSubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.billing.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1BillingSubscriptionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing
          .subscriptions(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1BillingSubscriptionsIdReviseKey() {
  return ['v1', '/v1/billing/subscriptions/{id}/revise', 'POST'] as const
}

export function usePostV1BillingSubscriptionsIdRevise<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['revise']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.billing.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['revise']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['revise']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.billing.subscriptions>['revise']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BillingSubscriptionsIdReviseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['revise']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['revise']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.billing.subscriptions>['revise']['post']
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
              ReturnType<typeof client.v1.billing.subscriptions>['revise']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.billing.subscriptions>['revise']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing
          .subscriptions(params)
          .revise.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1BillingSubscriptionsIdSuspendKey() {
  return ['v1', '/v1/billing/subscriptions/{id}/suspend', 'POST'] as const
}

export function usePostV1BillingSubscriptionsIdSuspend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['suspend']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.billing.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['suspend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['suspend']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.billing.subscriptions>['suspend']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BillingSubscriptionsIdSuspendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['suspend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['suspend']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.billing.subscriptions>['suspend']['post']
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
              ReturnType<typeof client.v1.billing.subscriptions>['suspend']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.billing.subscriptions>['suspend']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing
          .subscriptions(params)
          .suspend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1BillingSubscriptionsIdCancelKey() {
  return ['v1', '/v1/billing/subscriptions/{id}/cancel', 'POST'] as const
}

export function usePostV1BillingSubscriptionsIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['cancel']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.billing.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['cancel']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.billing.subscriptions>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BillingSubscriptionsIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['cancel']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.billing.subscriptions>['cancel']['post']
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
              ReturnType<typeof client.v1.billing.subscriptions>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.billing.subscriptions>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing
          .subscriptions(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1BillingSubscriptionsIdActivateKey() {
  return ['v1', '/v1/billing/subscriptions/{id}/activate', 'POST'] as const
}

export function usePostV1BillingSubscriptionsIdActivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['activate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.billing.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['activate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['activate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.billing.subscriptions>['activate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BillingSubscriptionsIdActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['activate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['activate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.billing.subscriptions>['activate']['post']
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
              ReturnType<typeof client.v1.billing.subscriptions>['activate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.billing.subscriptions>['activate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing
          .subscriptions(params)
          .activate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1BillingSubscriptionsIdCaptureKey() {
  return ['v1', '/v1/billing/subscriptions/{id}/capture', 'POST'] as const
}

export function usePostV1BillingSubscriptionsIdCapture<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['capture']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.billing.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['capture']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['capture']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.billing.subscriptions>['capture']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BillingSubscriptionsIdCaptureKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['capture']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['capture']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.billing.subscriptions>['capture']['post']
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
              ReturnType<typeof client.v1.billing.subscriptions>['capture']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.billing.subscriptions>['capture']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing
          .subscriptions(params)
          .capture.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BillingSubscriptionsIdTransactionsKey(
  params: Parameters<typeof client.v1.billing.subscriptions>[0],
  options: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/billing/subscriptions/{id}/transactions', params, keyArgs] as const
}

export function useGetV1BillingSubscriptionsIdTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['transactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.billing.subscriptions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['transactions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v1.billing.subscriptions>['transactions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BillingSubscriptionsIdTransactionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['transactions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.billing
          .subscriptions(params)
          .transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BillingSubscriptionsIdTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['transactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.billing.subscriptions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['transactions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v1.billing.subscriptions>['transactions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BillingSubscriptionsIdTransactionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['transactions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.billing
          .subscriptions(params)
          .transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
