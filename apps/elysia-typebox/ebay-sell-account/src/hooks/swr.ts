import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAdvertisingEligibilityKey() {
  return ['advertising_eligibility'] as const
}

export function getCustomPolicyKey() {
  return ['custom_policy'] as const
}

export function getFulfillmentPolicyKey() {
  return ['fulfillment_policy'] as const
}

export function getKycKey() {
  return ['kyc'] as const
}

export function getPaymentPolicyKey() {
  return ['payment_policy'] as const
}

export function getPaymentsProgramKey() {
  return ['payments_program'] as const
}

export function getPrivilegeKey() {
  return ['privilege'] as const
}

export function getProgramKey() {
  return ['program'] as const
}

export function getRateTableKey() {
  return ['rate_table'] as const
}

export function getReturnPolicyKey() {
  return ['return_policy'] as const
}

export function getSalesTaxKey() {
  return ['sales_tax'] as const
}

export function getSubscriptionKey() {
  return ['subscription'] as const
}

export function getGetAdvertisingEligibilityKey(
  options: Parameters<typeof client.advertising_eligibility.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['advertising_eligibility', '/advertising_eligibility', keyArgs] as const
}

export function useGetAdvertisingEligibility<
  TError = Exclude<Awaited<ReturnType<typeof client.advertising_eligibility.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.advertising_eligibility.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.advertising_eligibility.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdvertisingEligibilityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.advertising_eligibility.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.advertising_eligibility.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdvertisingEligibility<
  TError = Exclude<Awaited<ReturnType<typeof client.advertising_eligibility.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.advertising_eligibility.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.advertising_eligibility.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdvertisingEligibilityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.advertising_eligibility.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.advertising_eligibility.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCustomPolicyIndexKey(
  options: Parameters<typeof client.custom_policy.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['custom_policy', '/custom_policy/', keyArgs] as const
}

export function useGetCustomPolicyIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.custom_policy.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.custom_policy.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.custom_policy.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomPolicyIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.custom_policy.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.custom_policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomPolicyIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.custom_policy.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.custom_policy.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.custom_policy.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomPolicyIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.custom_policy.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.custom_policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCustomPolicyIndexKey() {
  return ['custom_policy', '/custom_policy/', 'POST'] as const
}

export function usePostCustomPolicyIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.custom_policy.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.custom_policy.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.custom_policy.post>[0]
      options: Parameters<typeof client.custom_policy.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCustomPolicyIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.custom_policy.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.custom_policy.post>[0]
        options: Parameters<typeof client.custom_policy.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.custom_policy.post>[0]
            options: Parameters<typeof client.custom_policy.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.custom_policy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomPolicyCustomPolicyIdKey(
  params: Parameters<typeof client.custom_policy>[0],
) {
  return ['custom_policy', '/custom_policy/{custom_policy_id}', params] as const
}

export function useGetCustomPolicyCustomPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_policy>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.custom_policy>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomPolicyCustomPolicyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.custom_policy(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomPolicyCustomPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_policy>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.custom_policy>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomPolicyCustomPolicyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.custom_policy(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCustomPolicyCustomPolicyIdKey() {
  return ['custom_policy', '/custom_policy/{custom_policy_id}', 'PUT'] as const
}

export function usePutCustomPolicyCustomPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_policy>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_policy>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_policy>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.custom_policy>['put']>[0]
        options: Parameters<ReturnType<typeof client.custom_policy>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCustomPolicyCustomPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_policy>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.custom_policy>['put']>[0]
        options: Parameters<ReturnType<typeof client.custom_policy>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.custom_policy>['put']>[0]
            options: Parameters<ReturnType<typeof client.custom_policy>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.custom_policy(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFulfillmentPolicyKey(
  options: Parameters<typeof client.fulfillment_policy.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fulfillment_policy', '/fulfillment_policy', keyArgs] as const
}

export function useGetFulfillmentPolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.fulfillment_policy.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.fulfillment_policy.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.fulfillment_policy.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFulfillmentPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.fulfillment_policy.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fulfillment_policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFulfillmentPolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.fulfillment_policy.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.fulfillment_policy.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.fulfillment_policy.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFulfillmentPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.fulfillment_policy.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fulfillment_policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFulfillmentPolicyIndexKey() {
  return ['fulfillment_policy', '/fulfillment_policy/', 'POST'] as const
}

export function usePostFulfillmentPolicyIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.fulfillment_policy.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.fulfillment_policy.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.fulfillment_policy.post>[0]
      options?: Parameters<typeof client.fulfillment_policy.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFulfillmentPolicyIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.fulfillment_policy.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.fulfillment_policy.post>[0]
        options?: Parameters<typeof client.fulfillment_policy.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.fulfillment_policy.post>[0]
            options?: Parameters<typeof client.fulfillment_policy.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.fulfillment_policy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFulfillmentPolicyGetByPolicyNameKey(
  options: Parameters<typeof client.fulfillment_policy.get_by_policy_name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fulfillment_policy', '/fulfillment_policy/get_by_policy_name', keyArgs] as const
}

export function useGetFulfillmentPolicyGetByPolicyName<
  TError = Exclude<
    Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.fulfillment_policy.get_by_policy_name.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFulfillmentPolicyGetByPolicyNameKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.fulfillment_policy.get_by_policy_name.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFulfillmentPolicyGetByPolicyName<
  TError = Exclude<
    Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.fulfillment_policy.get_by_policy_name.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFulfillmentPolicyGetByPolicyNameKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.fulfillment_policy.get_by_policy_name.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFulfillmentPolicyFulfillmentPolicyIdKey(
  params: Parameters<typeof client.fulfillment_policy>[0],
) {
  return ['fulfillment_policy', '/fulfillment_policy/{fulfillmentPolicyId}', params] as const
}

export function useGetFulfillmentPolicyFulfillmentPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fulfillment_policy>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.fulfillment_policy>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFulfillmentPolicyFulfillmentPolicyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fulfillment_policy(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFulfillmentPolicyFulfillmentPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fulfillment_policy>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.fulfillment_policy>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFulfillmentPolicyFulfillmentPolicyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fulfillment_policy(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFulfillmentPolicyFulfillmentPolicyIdKey() {
  return ['fulfillment_policy', '/fulfillment_policy/{fulfillmentPolicyId}', 'PUT'] as const
}

export function usePutFulfillmentPolicyFulfillmentPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fulfillment_policy>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.fulfillment_policy>['put']>[0]
        options?: Parameters<ReturnType<typeof client.fulfillment_policy>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFulfillmentPolicyFulfillmentPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.fulfillment_policy>['put']>[0]
        options?: Parameters<ReturnType<typeof client.fulfillment_policy>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.fulfillment_policy>['put']>[0]
            options?: Parameters<ReturnType<typeof client.fulfillment_policy>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.fulfillment_policy(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFulfillmentPolicyFulfillmentPolicyIdKey() {
  return ['fulfillment_policy', '/fulfillment_policy/{fulfillmentPolicyId}', 'DELETE'] as const
}

export function useDeleteFulfillmentPolicyFulfillmentPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fulfillment_policy>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.fulfillment_policy>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.fulfillment_policy>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFulfillmentPolicyFulfillmentPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.fulfillment_policy>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.fulfillment_policy>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.fulfillment_policy>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.fulfillment_policy>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .fulfillment_policy(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKycKey() {
  return ['kyc', '/kyc'] as const
}

export function useGetKyc<
  TError = Exclude<Awaited<ReturnType<typeof client.kyc.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.kyc.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.kyc.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetKycKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<Extract<Awaited<ReturnType<typeof client.kyc.get>>, { error: null }>['data'], TError>(
      swrKey,
      async () => {
        const { data, error } = await client.kyc.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKyc<
  TError = Exclude<Awaited<ReturnType<typeof client.kyc.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.kyc.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.kyc.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetKycKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.kyc.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kyc.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPaymentPolicyKey(options: Parameters<typeof client.payment_policy.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payment_policy', '/payment_policy', keyArgs] as const
}

export function useGetPaymentPolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_policy.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.payment_policy.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.payment_policy.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.payment_policy.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payment_policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentPolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_policy.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.payment_policy.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.payment_policy.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.payment_policy.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payment_policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPaymentPolicyKey() {
  return ['payment_policy', '/payment_policy', 'POST'] as const
}

export function usePostPaymentPolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_policy.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.payment_policy.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payment_policy.post>[0]
      options?: Parameters<typeof client.payment_policy.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.payment_policy.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payment_policy.post>[0]
        options?: Parameters<typeof client.payment_policy.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payment_policy.post>[0]
            options?: Parameters<typeof client.payment_policy.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payment_policy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPaymentPolicyGetByPolicyNameKey(
  options: Parameters<typeof client.payment_policy.get_by_policy_name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payment_policy', '/payment_policy/get_by_policy_name', keyArgs] as const
}

export function useGetPaymentPolicyGetByPolicyName<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.payment_policy.get_by_policy_name.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentPolicyGetByPolicyNameKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payment_policy.get_by_policy_name.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentPolicyGetByPolicyName<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.payment_policy.get_by_policy_name.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentPolicyGetByPolicyNameKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payment_policy.get_by_policy_name.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPaymentPolicyPaymentPolicyIdKey(
  params: Parameters<typeof client.payment_policy>[0],
) {
  return ['payment_policy', '/payment_policy/{payment_policy_id}', params] as const
}

export function useGetPaymentPolicyPaymentPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_policy>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.payment_policy>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentPolicyPaymentPolicyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payment_policy(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentPolicyPaymentPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_policy>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.payment_policy>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentPolicyPaymentPolicyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payment_policy(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPaymentPolicyPaymentPolicyIdKey() {
  return ['payment_policy', '/payment_policy/{payment_policy_id}', 'PUT'] as const
}

export function usePutPaymentPolicyPaymentPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_policy>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_policy>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.payment_policy>['put']>[0]
        options?: Parameters<ReturnType<typeof client.payment_policy>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPaymentPolicyPaymentPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_policy>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.payment_policy>['put']>[0]
        options?: Parameters<ReturnType<typeof client.payment_policy>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.payment_policy>['put']>[0]
            options?: Parameters<ReturnType<typeof client.payment_policy>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.payment_policy(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePaymentPolicyPaymentPolicyIdKey() {
  return ['payment_policy', '/payment_policy/{payment_policy_id}', 'DELETE'] as const
}

export function useDeletePaymentPolicyPaymentPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_policy>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_policy>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.payment_policy>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.payment_policy>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePaymentPolicyPaymentPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_policy>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.payment_policy>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.payment_policy>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.payment_policy>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.payment_policy>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.payment_policy(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPaymentsProgramMarketplaceIdPaymentsProgramTypeKey(
  params: Parameters<typeof client.payments_program>[0],
  params2: Parameters<ReturnType<typeof client.payments_program>>[0],
) {
  return [
    'payments_program',
    '/payments_program/{marketplace_id}/{payments_program_type}',
    params,
    params2,
  ] as const
}

export function useGetPaymentsProgramMarketplaceIdPaymentsProgramType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments_program>[0],
  params2: Parameters<ReturnType<typeof client.payments_program>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.payments_program>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentsProgramMarketplaceIdPaymentsProgramTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payments_program(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentsProgramMarketplaceIdPaymentsProgramType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments_program>[0],
  params2: Parameters<ReturnType<typeof client.payments_program>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.payments_program>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentsProgramMarketplaceIdPaymentsProgramTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payments_program(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboardingKey(
  params: Parameters<typeof client.payments_program>[0],
  params2: Parameters<ReturnType<typeof client.payments_program>>[0],
) {
  return [
    'payments_program',
    '/payments_program/{marketplace_id}/{payments_program_type}/onboarding',
    params,
    params2,
  ] as const
}

export function useGetPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboarding<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments_program>[0],
  params2: Parameters<ReturnType<typeof client.payments_program>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboardingKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .payments_program(params)(params2)
          .onboarding.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboarding<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments_program>[0],
  params2: Parameters<ReturnType<typeof client.payments_program>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboardingKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .payments_program(params)(params2)
          .onboarding.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPrivilegeKey() {
  return ['privilege', '/privilege'] as const
}

export function useGetPrivilege<
  TError = Exclude<Awaited<ReturnType<typeof client.privilege.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.privilege.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.privilege.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPrivilegeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.privilege.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.privilege.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPrivilege<
  TError = Exclude<Awaited<ReturnType<typeof client.privilege.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.privilege.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.privilege.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPrivilegeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.privilege.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.privilege.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProgramGetOptedInProgramsKey() {
  return ['program', '/program/get_opted_in_programs'] as const
}

export function useGetProgramGetOptedInPrograms<
  TError = Exclude<
    Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.program.get_opted_in_programs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProgramGetOptedInProgramsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.program.get_opted_in_programs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProgramGetOptedInPrograms<
  TError = Exclude<
    Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.program.get_opted_in_programs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProgramGetOptedInProgramsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.program.get_opted_in_programs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProgramOptInKey() {
  return ['program', '/program/opt_in', 'POST'] as const
}

export function usePostProgramOptIn<
  TError = Exclude<Awaited<ReturnType<typeof client.program.opt_in.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.program.opt_in.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.program.opt_in.post>[0]
      options?: Parameters<typeof client.program.opt_in.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProgramOptInKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.program.opt_in.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.program.opt_in.post>[0]
        options?: Parameters<typeof client.program.opt_in.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.program.opt_in.post>[0]
            options?: Parameters<typeof client.program.opt_in.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.program.opt_in.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProgramOptOutKey() {
  return ['program', '/program/opt_out', 'POST'] as const
}

export function usePostProgramOptOut<
  TError = Exclude<Awaited<ReturnType<typeof client.program.opt_out.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.program.opt_out.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.program.opt_out.post>[0]
      options?: Parameters<typeof client.program.opt_out.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProgramOptOutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.program.opt_out.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.program.opt_out.post>[0]
        options?: Parameters<typeof client.program.opt_out.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.program.opt_out.post>[0]
            options?: Parameters<typeof client.program.opt_out.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.program.opt_out.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRateTableKey(options?: Parameters<typeof client.rate_table.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rate_table', '/rate_table', keyArgs] as const
}

export function useGetRateTable<
  TError = Exclude<Awaited<ReturnType<typeof client.rate_table.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rate_table.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rate_table.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRateTableKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.rate_table.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rate_table.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRateTable<
  TError = Exclude<Awaited<ReturnType<typeof client.rate_table.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rate_table.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rate_table.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRateTableKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.rate_table.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rate_table.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReturnPolicyKey(options: Parameters<typeof client.return_policy.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['return_policy', '/return_policy', keyArgs] as const
}

export function useGetReturnPolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.return_policy.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.return_policy.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.return_policy.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReturnPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.return_policy.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.return_policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReturnPolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.return_policy.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.return_policy.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.return_policy.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReturnPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.return_policy.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.return_policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostReturnPolicyKey() {
  return ['return_policy', '/return_policy', 'POST'] as const
}

export function usePostReturnPolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.return_policy.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.return_policy.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.return_policy.post>[0]
      options?: Parameters<typeof client.return_policy.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReturnPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.return_policy.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.return_policy.post>[0]
        options?: Parameters<typeof client.return_policy.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.return_policy.post>[0]
            options?: Parameters<typeof client.return_policy.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.return_policy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReturnPolicyGetByPolicyNameKey(
  options: Parameters<typeof client.return_policy.get_by_policy_name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['return_policy', '/return_policy/get_by_policy_name', keyArgs] as const
}

export function useGetReturnPolicyGetByPolicyName<
  TError = Exclude<
    Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.return_policy.get_by_policy_name.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReturnPolicyGetByPolicyNameKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.return_policy.get_by_policy_name.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReturnPolicyGetByPolicyName<
  TError = Exclude<
    Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.return_policy.get_by_policy_name.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReturnPolicyGetByPolicyNameKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.return_policy.get_by_policy_name.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReturnPolicyReturnPolicyIdKey(
  params: Parameters<typeof client.return_policy>[0],
) {
  return ['return_policy', '/return_policy/{return_policy_id}', params] as const
}

export function useGetReturnPolicyReturnPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.return_policy>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.return_policy>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReturnPolicyReturnPolicyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.return_policy(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReturnPolicyReturnPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.return_policy>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.return_policy>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReturnPolicyReturnPolicyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.return_policy(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutReturnPolicyReturnPolicyIdKey() {
  return ['return_policy', '/return_policy/{return_policy_id}', 'PUT'] as const
}

export function usePutReturnPolicyReturnPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.return_policy>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.return_policy>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.return_policy>['put']>[0]
        options?: Parameters<ReturnType<typeof client.return_policy>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutReturnPolicyReturnPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.return_policy>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.return_policy>['put']>[0]
        options?: Parameters<ReturnType<typeof client.return_policy>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.return_policy>['put']>[0]
            options?: Parameters<ReturnType<typeof client.return_policy>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.return_policy(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteReturnPolicyReturnPolicyIdKey() {
  return ['return_policy', '/return_policy/{return_policy_id}', 'DELETE'] as const
}

export function useDeleteReturnPolicyReturnPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.return_policy>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.return_policy>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.return_policy>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.return_policy>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteReturnPolicyReturnPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.return_policy>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.return_policy>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.return_policy>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.return_policy>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.return_policy>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.return_policy(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSalesTaxKey(options: Parameters<typeof client.sales_tax.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sales_tax', '/sales_tax', keyArgs] as const
}

export function useGetSalesTax<
  TError = Exclude<Awaited<ReturnType<typeof client.sales_tax.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sales_tax.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sales_tax.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSalesTaxKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sales_tax.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sales_tax.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSalesTax<
  TError = Exclude<Awaited<ReturnType<typeof client.sales_tax.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sales_tax.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sales_tax.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSalesTaxKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sales_tax.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sales_tax.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSalesTaxCountryCodeJurisdictionIdKey(
  params: Parameters<typeof client.sales_tax>[0],
  params2: Parameters<ReturnType<typeof client.sales_tax>>[0],
) {
  return ['sales_tax', '/sales_tax/{countryCode}/{jurisdictionId}', params, params2] as const
}

export function useGetSalesTaxCountryCodeJurisdictionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sales_tax>[0],
  params2: Parameters<ReturnType<typeof client.sales_tax>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSalesTaxCountryCodeJurisdictionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sales_tax(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSalesTaxCountryCodeJurisdictionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sales_tax>[0],
  params2: Parameters<ReturnType<typeof client.sales_tax>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSalesTaxCountryCodeJurisdictionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sales_tax(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSalesTaxCountryCodeJurisdictionIdKey() {
  return ['sales_tax', '/sales_tax/{countryCode}/{jurisdictionId}', 'PUT'] as const
}

export function usePutSalesTaxCountryCodeJurisdictionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sales_tax>[0],
  params2: Parameters<ReturnType<typeof client.sales_tax>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSalesTaxCountryCodeJurisdictionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sales_tax(params)(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSalesTaxCountryCodeJurisdictionIdKey() {
  return ['sales_tax', '/sales_tax/{countryCode}/{jurisdictionId}', 'DELETE'] as const
}

export function useDeleteSalesTaxCountryCodeJurisdictionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sales_tax>[0],
  params2: Parameters<ReturnType<typeof client.sales_tax>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSalesTaxCountryCodeJurisdictionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sales_tax(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSubscriptionKey(options?: Parameters<typeof client.subscription.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscription', '/subscription', keyArgs] as const
}

export function useGetSubscription<
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.subscription.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subscription.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubscription<
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.subscription.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subscription.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
