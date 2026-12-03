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

export function getAdvertisingEligibilityQueryKey(
  options: Parameters<typeof client.advertising_eligibility.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['advertising_eligibility', '/advertising_eligibility', keyArgs] as const
}

export function getAdvertisingEligibilityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.advertising_eligibility.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.advertising_eligibility.get>>['error'], null>,
>(options: Parameters<typeof client.advertising_eligibility.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.advertising_eligibility.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdvertisingEligibilityQueryKey>
  >({
    queryKey: getAdvertisingEligibilityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.advertising_eligibility.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdvertisingEligibility<
  TData = Extract<
    Awaited<ReturnType<typeof client.advertising_eligibility.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.advertising_eligibility.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.advertising_eligibility.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdvertisingEligibilityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.advertising_eligibility.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAdvertisingEligibilityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdvertisingEligibility<
  TData = Extract<
    Awaited<ReturnType<typeof client.advertising_eligibility.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.advertising_eligibility.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.advertising_eligibility.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdvertisingEligibilityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.advertising_eligibility.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAdvertisingEligibilityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCustomPolicyIndexQueryKey(
  options: Parameters<typeof client.custom_policy.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['custom_policy', '/custom_policy/', keyArgs] as const
}

export function getCustomPolicyIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.custom_policy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.custom_policy.get>>['error'], null>,
>(options: Parameters<typeof client.custom_policy.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.custom_policy.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCustomPolicyIndexQueryKey>
  >({
    queryKey: getCustomPolicyIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.custom_policy.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCustomPolicyIndex<
  TData = Extract<Awaited<ReturnType<typeof client.custom_policy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.custom_policy.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.custom_policy.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCustomPolicyIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.custom_policy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCustomPolicyIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCustomPolicyIndex<
  TData = Extract<Awaited<ReturnType<typeof client.custom_policy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.custom_policy.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.custom_policy.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCustomPolicyIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.custom_policy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCustomPolicyIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCustomPolicyIndexMutationKey() {
  return ['custom_policy', '/custom_policy/', 'POST'] as const
}

export function getPostCustomPolicyIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.custom_policy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.custom_policy.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.custom_policy.post>[0]
      options: Parameters<typeof client.custom_policy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomPolicyIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custom_policy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomPolicyIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.custom_policy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.custom_policy.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.custom_policy.post>[0]
          options: Parameters<typeof client.custom_policy.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCustomPolicyIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCustomPolicyCustomPolicyIdQueryKey(
  params: Parameters<typeof client.custom_policy>[0],
) {
  return ['custom_policy', '/custom_policy/{custom_policy_id}', params] as const
}

export function getCustomPolicyCustomPolicyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_policy>[0],
  options: Parameters<ReturnType<typeof client.custom_policy>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomPolicyCustomPolicyIdQueryKey>
  >({
    queryKey: getCustomPolicyCustomPolicyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .custom_policy(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomPolicyCustomPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_policy>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomPolicyCustomPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.custom_policy>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCustomPolicyCustomPolicyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomPolicyCustomPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_policy>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomPolicyCustomPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.custom_policy>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCustomPolicyCustomPolicyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCustomPolicyCustomPolicyIdMutationKey() {
  return ['custom_policy', '/custom_policy/{custom_policy_id}', 'PUT'] as const
}

export function getPutCustomPolicyCustomPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_policy>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.custom_policy>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom_policy>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.custom_policy>['put']>[0]
      options: Parameters<ReturnType<typeof client.custom_policy>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomPolicyCustomPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custom_policy(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomPolicyCustomPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_policy>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.custom_policy>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custom_policy>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.custom_policy>['put']>[0]
          options: Parameters<ReturnType<typeof client.custom_policy>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCustomPolicyCustomPolicyIdMutationOptions<TError, TOnMutateResult>(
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

export function getFulfillmentPolicyQueryKey(
  options: Parameters<typeof client.fulfillment_policy.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fulfillment_policy', '/fulfillment_policy', keyArgs] as const
}

export function getFulfillmentPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.fulfillment_policy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fulfillment_policy.get>>['error'], null>,
>(options: Parameters<typeof client.fulfillment_policy.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.fulfillment_policy.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFulfillmentPolicyQueryKey>
  >({
    queryKey: getFulfillmentPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fulfillment_policy.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFulfillmentPolicy<
  TData = Extract<
    Awaited<ReturnType<typeof client.fulfillment_policy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fulfillment_policy.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fulfillment_policy.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFulfillmentPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.fulfillment_policy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFulfillmentPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFulfillmentPolicy<
  TData = Extract<
    Awaited<ReturnType<typeof client.fulfillment_policy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fulfillment_policy.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fulfillment_policy.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFulfillmentPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.fulfillment_policy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFulfillmentPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFulfillmentPolicyIndexMutationKey() {
  return ['fulfillment_policy', '/fulfillment_policy/', 'POST'] as const
}

export function getPostFulfillmentPolicyIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fulfillment_policy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fulfillment_policy.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fulfillment_policy.post>[0]
      options?: Parameters<typeof client.fulfillment_policy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFulfillmentPolicyIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fulfillment_policy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFulfillmentPolicyIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.fulfillment_policy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.fulfillment_policy.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.fulfillment_policy.post>[0]
          options?: Parameters<typeof client.fulfillment_policy.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFulfillmentPolicyIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFulfillmentPolicyGetByPolicyNameQueryKey(
  options: Parameters<typeof client.fulfillment_policy.get_by_policy_name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fulfillment_policy', '/fulfillment_policy/get_by_policy_name', keyArgs] as const
}

export function getFulfillmentPolicyGetByPolicyNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.fulfillment_policy.get_by_policy_name.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFulfillmentPolicyGetByPolicyNameQueryKey>
  >({
    queryKey: getFulfillmentPolicyGetByPolicyNameQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fulfillment_policy.get_by_policy_name.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFulfillmentPolicyGetByPolicyName<
  TData = Extract<
    Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFulfillmentPolicyGetByPolicyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.fulfillment_policy.get_by_policy_name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getFulfillmentPolicyGetByPolicyNameQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFulfillmentPolicyGetByPolicyName<
  TData = Extract<
    Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFulfillmentPolicyGetByPolicyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.fulfillment_policy.get_by_policy_name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getFulfillmentPolicyGetByPolicyNameQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFulfillmentPolicyFulfillmentPolicyIdQueryKey(
  params: Parameters<typeof client.fulfillment_policy>[0],
) {
  return ['fulfillment_policy', '/fulfillment_policy/{fulfillmentPolicyId}', params] as const
}

export function getFulfillmentPolicyFulfillmentPolicyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fulfillment_policy>[0],
  options?: Parameters<ReturnType<typeof client.fulfillment_policy>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFulfillmentPolicyFulfillmentPolicyIdQueryKey>
  >({
    queryKey: getFulfillmentPolicyFulfillmentPolicyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .fulfillment_policy(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFulfillmentPolicyFulfillmentPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fulfillment_policy>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFulfillmentPolicyFulfillmentPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fulfillment_policy>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFulfillmentPolicyFulfillmentPolicyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFulfillmentPolicyFulfillmentPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fulfillment_policy>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFulfillmentPolicyFulfillmentPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fulfillment_policy>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFulfillmentPolicyFulfillmentPolicyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutFulfillmentPolicyFulfillmentPolicyIdMutationKey() {
  return ['fulfillment_policy', '/fulfillment_policy/{fulfillmentPolicyId}', 'PUT'] as const
}

export function getPutFulfillmentPolicyFulfillmentPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.fulfillment_policy>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.fulfillment_policy>['put']>[0]
      options?: Parameters<ReturnType<typeof client.fulfillment_policy>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFulfillmentPolicyFulfillmentPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fulfillment_policy(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFulfillmentPolicyFulfillmentPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.fulfillment_policy>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.fulfillment_policy>['put']>[0]
          options?: Parameters<ReturnType<typeof client.fulfillment_policy>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFulfillmentPolicyFulfillmentPolicyIdMutationOptions<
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

export function getDeleteFulfillmentPolicyFulfillmentPolicyIdMutationKey() {
  return ['fulfillment_policy', '/fulfillment_policy/{fulfillmentPolicyId}', 'DELETE'] as const
}

export function getDeleteFulfillmentPolicyFulfillmentPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.fulfillment_policy>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.fulfillment_policy>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.fulfillment_policy>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFulfillmentPolicyFulfillmentPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fulfillment_policy(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFulfillmentPolicyFulfillmentPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.fulfillment_policy>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.fulfillment_policy>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.fulfillment_policy>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFulfillmentPolicyFulfillmentPolicyIdMutationOptions<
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

export function getKycQueryKey() {
  return ['kyc', '/kyc'] as const
}

export function getKycQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.kyc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kyc.get>>['error'], null>,
>(options?: Parameters<typeof client.kyc.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.kyc.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKycQueryKey>
  >({
    queryKey: getKycQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.kyc.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKyc<
  TData = Extract<Awaited<ReturnType<typeof client.kyc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kyc.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.kyc.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKycQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.kyc.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKycQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKyc<
  TData = Extract<Awaited<ReturnType<typeof client.kyc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kyc.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.kyc.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKycQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.kyc.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKycQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPaymentPolicyQueryKey(options: Parameters<typeof client.payment_policy.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payment_policy', '/payment_policy', keyArgs] as const
}

export function getPaymentPolicyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.payment_policy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_policy.get>>['error'], null>,
>(options: Parameters<typeof client.payment_policy.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.payment_policy.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentPolicyQueryKey>
  >({
    queryKey: getPaymentPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.payment_policy.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePaymentPolicy<
  TData = Extract<Awaited<ReturnType<typeof client.payment_policy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_policy.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.payment_policy.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.payment_policy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPaymentPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePaymentPolicy<
  TData = Extract<Awaited<ReturnType<typeof client.payment_policy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_policy.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.payment_policy.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.payment_policy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPaymentPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPaymentPolicyMutationKey() {
  return ['payment_policy', '/payment_policy', 'POST'] as const
}

export function getPostPaymentPolicyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_policy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.payment_policy.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.payment_policy.post>[0]
      options?: Parameters<typeof client.payment_policy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_policy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentPolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_policy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.payment_policy.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.payment_policy.post>[0]
          options?: Parameters<typeof client.payment_policy.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPaymentPolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPaymentPolicyGetByPolicyNameQueryKey(
  options: Parameters<typeof client.payment_policy.get_by_policy_name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payment_policy', '/payment_policy/get_by_policy_name', keyArgs] as const
}

export function getPaymentPolicyGetByPolicyNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.payment_policy.get_by_policy_name.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentPolicyGetByPolicyNameQueryKey>
  >({
    queryKey: getPaymentPolicyGetByPolicyNameQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.payment_policy.get_by_policy_name.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePaymentPolicyGetByPolicyName<
  TData = Extract<
    Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentPolicyGetByPolicyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.payment_policy.get_by_policy_name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPaymentPolicyGetByPolicyNameQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePaymentPolicyGetByPolicyName<
  TData = Extract<
    Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentPolicyGetByPolicyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.payment_policy.get_by_policy_name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPaymentPolicyGetByPolicyNameQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPaymentPolicyPaymentPolicyIdQueryKey(
  params: Parameters<typeof client.payment_policy>[0],
) {
  return ['payment_policy', '/payment_policy/{payment_policy_id}', params] as const
}

export function getPaymentPolicyPaymentPolicyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_policy>[0],
  options?: Parameters<ReturnType<typeof client.payment_policy>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentPolicyPaymentPolicyIdQueryKey>
  >({
    queryKey: getPaymentPolicyPaymentPolicyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .payment_policy(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePaymentPolicyPaymentPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_policy>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentPolicyPaymentPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payment_policy>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPaymentPolicyPaymentPolicyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePaymentPolicyPaymentPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_policy>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentPolicyPaymentPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payment_policy>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPaymentPolicyPaymentPolicyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutPaymentPolicyPaymentPolicyIdMutationKey() {
  return ['payment_policy', '/payment_policy/{payment_policy_id}', 'PUT'] as const
}

export function getPutPaymentPolicyPaymentPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.payment_policy>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payment_policy>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.payment_policy>['put']>[0]
      options?: Parameters<ReturnType<typeof client.payment_policy>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPaymentPolicyPaymentPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_policy(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPaymentPolicyPaymentPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.payment_policy>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payment_policy>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.payment_policy>['put']>[0]
          options?: Parameters<ReturnType<typeof client.payment_policy>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPaymentPolicyPaymentPolicyIdMutationOptions<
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

export function getDeletePaymentPolicyPaymentPolicyIdMutationKey() {
  return ['payment_policy', '/payment_policy/{payment_policy_id}', 'DELETE'] as const
}

export function getDeletePaymentPolicyPaymentPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.payment_policy>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payment_policy>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.payment_policy>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.payment_policy>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePaymentPolicyPaymentPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_policy(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePaymentPolicyPaymentPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.payment_policy>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payment_policy>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.payment_policy>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.payment_policy>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePaymentPolicyPaymentPolicyIdMutationOptions<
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

export function getPaymentsProgramMarketplaceIdPaymentsProgramTypeQueryKey(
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

export function getPaymentsProgramMarketplaceIdPaymentsProgramTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments_program>[0],
  params2: Parameters<ReturnType<typeof client.payments_program>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.payments_program>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentsProgramMarketplaceIdPaymentsProgramTypeQueryKey>
  >({
    queryKey: getPaymentsProgramMarketplaceIdPaymentsProgramTypeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .payments_program(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePaymentsProgramMarketplaceIdPaymentsProgramType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments_program>[0],
  params2: Parameters<ReturnType<typeof client.payments_program>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentsProgramMarketplaceIdPaymentsProgramTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.payments_program>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPaymentsProgramMarketplaceIdPaymentsProgramTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePaymentsProgramMarketplaceIdPaymentsProgramType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments_program>[0],
  params2: Parameters<ReturnType<typeof client.payments_program>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentsProgramMarketplaceIdPaymentsProgramTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.payments_program>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPaymentsProgramMarketplaceIdPaymentsProgramTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboardingQueryKey(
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

export function getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboardingQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments_program>[0],
  params2: Parameters<ReturnType<typeof client.payments_program>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboardingQueryKey>
  >({
    queryKey: getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboardingQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .payments_program(params)(params2)
        .onboarding.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePaymentsProgramMarketplaceIdPaymentsProgramTypeOnboarding<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboardingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboardingQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePaymentsProgramMarketplaceIdPaymentsProgramTypeOnboarding<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboardingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboardingQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPrivilegeQueryKey() {
  return ['privilege', '/privilege'] as const
}

export function getPrivilegeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.privilege.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.privilege.get>>['error'], null>,
>(options?: Parameters<typeof client.privilege.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.privilege.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPrivilegeQueryKey>
  >({
    queryKey: getPrivilegeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.privilege.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePrivilege<
  TData = Extract<Awaited<ReturnType<typeof client.privilege.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.privilege.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.privilege.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPrivilegeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.privilege.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPrivilegeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePrivilege<
  TData = Extract<Awaited<ReturnType<typeof client.privilege.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.privilege.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.privilege.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPrivilegeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.privilege.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPrivilegeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProgramGetOptedInProgramsQueryKey() {
  return ['program', '/program/get_opted_in_programs'] as const
}

export function getProgramGetOptedInProgramsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.program.get_opted_in_programs.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProgramGetOptedInProgramsQueryKey>
  >({
    queryKey: getProgramGetOptedInProgramsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.program.get_opted_in_programs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProgramGetOptedInPrograms<
  TData = Extract<
    Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProgramGetOptedInProgramsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.program.get_opted_in_programs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProgramGetOptedInProgramsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProgramGetOptedInPrograms<
  TData = Extract<
    Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProgramGetOptedInProgramsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.program.get_opted_in_programs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProgramGetOptedInProgramsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProgramOptInMutationKey() {
  return ['program', '/program/opt_in', 'POST'] as const
}

export function getPostProgramOptInMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.program.opt_in.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.program.opt_in.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.program.opt_in.post>[0]
      options?: Parameters<typeof client.program.opt_in.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProgramOptInMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.program.opt_in.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProgramOptIn<
  TError = Exclude<Awaited<ReturnType<typeof client.program.opt_in.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.program.opt_in.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.program.opt_in.post>[0]
          options?: Parameters<typeof client.program.opt_in.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProgramOptInMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostProgramOptOutMutationKey() {
  return ['program', '/program/opt_out', 'POST'] as const
}

export function getPostProgramOptOutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.program.opt_out.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.program.opt_out.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.program.opt_out.post>[0]
      options?: Parameters<typeof client.program.opt_out.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProgramOptOutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.program.opt_out.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProgramOptOut<
  TError = Exclude<Awaited<ReturnType<typeof client.program.opt_out.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.program.opt_out.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.program.opt_out.post>[0]
          options?: Parameters<typeof client.program.opt_out.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProgramOptOutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRateTableQueryKey(options?: Parameters<typeof client.rate_table.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rate_table', '/rate_table', keyArgs] as const
}

export function getRateTableQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.rate_table.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rate_table.get>>['error'], null>,
>(options?: Parameters<typeof client.rate_table.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rate_table.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRateTableQueryKey>
  >({
    queryKey: getRateTableQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rate_table.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRateTable<
  TData = Extract<Awaited<ReturnType<typeof client.rate_table.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rate_table.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rate_table.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRateTableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rate_table.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRateTableQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRateTable<
  TData = Extract<Awaited<ReturnType<typeof client.rate_table.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rate_table.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rate_table.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRateTableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rate_table.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRateTableQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReturnPolicyQueryKey(options: Parameters<typeof client.return_policy.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['return_policy', '/return_policy', keyArgs] as const
}

export function getReturnPolicyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.return_policy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.return_policy.get>>['error'], null>,
>(options: Parameters<typeof client.return_policy.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.return_policy.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReturnPolicyQueryKey>
  >({
    queryKey: getReturnPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.return_policy.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReturnPolicy<
  TData = Extract<Awaited<ReturnType<typeof client.return_policy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.return_policy.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.return_policy.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReturnPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.return_policy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getReturnPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReturnPolicy<
  TData = Extract<Awaited<ReturnType<typeof client.return_policy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.return_policy.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.return_policy.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReturnPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.return_policy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getReturnPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostReturnPolicyMutationKey() {
  return ['return_policy', '/return_policy', 'POST'] as const
}

export function getPostReturnPolicyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.return_policy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.return_policy.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.return_policy.post>[0]
      options?: Parameters<typeof client.return_policy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReturnPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.return_policy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReturnPolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.return_policy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.return_policy.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.return_policy.post>[0]
          options?: Parameters<typeof client.return_policy.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReturnPolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReturnPolicyGetByPolicyNameQueryKey(
  options: Parameters<typeof client.return_policy.get_by_policy_name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['return_policy', '/return_policy/get_by_policy_name', keyArgs] as const
}

export function getReturnPolicyGetByPolicyNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.return_policy.get_by_policy_name.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReturnPolicyGetByPolicyNameQueryKey>
  >({
    queryKey: getReturnPolicyGetByPolicyNameQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.return_policy.get_by_policy_name.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReturnPolicyGetByPolicyName<
  TData = Extract<
    Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReturnPolicyGetByPolicyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.return_policy.get_by_policy_name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getReturnPolicyGetByPolicyNameQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReturnPolicyGetByPolicyName<
  TData = Extract<
    Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReturnPolicyGetByPolicyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.return_policy.get_by_policy_name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getReturnPolicyGetByPolicyNameQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getReturnPolicyReturnPolicyIdQueryKey(
  params: Parameters<typeof client.return_policy>[0],
) {
  return ['return_policy', '/return_policy/{return_policy_id}', params] as const
}

export function getReturnPolicyReturnPolicyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.return_policy>[0],
  options?: Parameters<ReturnType<typeof client.return_policy>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReturnPolicyReturnPolicyIdQueryKey>
  >({
    queryKey: getReturnPolicyReturnPolicyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .return_policy(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReturnPolicyReturnPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.return_policy>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReturnPolicyReturnPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.return_policy>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getReturnPolicyReturnPolicyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReturnPolicyReturnPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.return_policy>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReturnPolicyReturnPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.return_policy>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getReturnPolicyReturnPolicyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutReturnPolicyReturnPolicyIdMutationKey() {
  return ['return_policy', '/return_policy/{return_policy_id}', 'PUT'] as const
}

export function getPutReturnPolicyReturnPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.return_policy>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.return_policy>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.return_policy>['put']>[0]
      options?: Parameters<ReturnType<typeof client.return_policy>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutReturnPolicyReturnPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.return_policy(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutReturnPolicyReturnPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.return_policy>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.return_policy>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.return_policy>['put']>[0]
          options?: Parameters<ReturnType<typeof client.return_policy>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutReturnPolicyReturnPolicyIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteReturnPolicyReturnPolicyIdMutationKey() {
  return ['return_policy', '/return_policy/{return_policy_id}', 'DELETE'] as const
}

export function getDeleteReturnPolicyReturnPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.return_policy>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.return_policy>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.return_policy>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.return_policy>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteReturnPolicyReturnPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.return_policy(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteReturnPolicyReturnPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.return_policy>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.return_policy>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.return_policy>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.return_policy>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteReturnPolicyReturnPolicyIdMutationOptions<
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

export function getSalesTaxQueryKey(options: Parameters<typeof client.sales_tax.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sales_tax', '/sales_tax', keyArgs] as const
}

export function getSalesTaxQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sales_tax.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales_tax.get>>['error'], null>,
>(options: Parameters<typeof client.sales_tax.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sales_tax.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSalesTaxQueryKey>
  >({
    queryKey: getSalesTaxQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sales_tax.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSalesTax<
  TData = Extract<Awaited<ReturnType<typeof client.sales_tax.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales_tax.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sales_tax.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSalesTaxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sales_tax.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSalesTaxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSalesTax<
  TData = Extract<Awaited<ReturnType<typeof client.sales_tax.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales_tax.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sales_tax.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSalesTaxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sales_tax.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSalesTaxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSalesTaxCountryCodeJurisdictionIdQueryKey(
  params: Parameters<typeof client.sales_tax>[0],
  params2: Parameters<ReturnType<typeof client.sales_tax>>[0],
) {
  return ['sales_tax', '/sales_tax/{countryCode}/{jurisdictionId}', params, params2] as const
}

export function getSalesTaxCountryCodeJurisdictionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sales_tax>[0],
  params2: Parameters<ReturnType<typeof client.sales_tax>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSalesTaxCountryCodeJurisdictionIdQueryKey>
  >({
    queryKey: getSalesTaxCountryCodeJurisdictionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sales_tax(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSalesTaxCountryCodeJurisdictionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sales_tax>[0],
  params2: Parameters<ReturnType<typeof client.sales_tax>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSalesTaxCountryCodeJurisdictionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSalesTaxCountryCodeJurisdictionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSalesTaxCountryCodeJurisdictionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sales_tax>[0],
  params2: Parameters<ReturnType<typeof client.sales_tax>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSalesTaxCountryCodeJurisdictionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSalesTaxCountryCodeJurisdictionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSalesTaxCountryCodeJurisdictionIdMutationKey() {
  return ['sales_tax', '/sales_tax/{countryCode}/{jurisdictionId}', 'PUT'] as const
}

export function getPutSalesTaxCountryCodeJurisdictionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sales_tax>[0],
  params2: Parameters<ReturnType<typeof client.sales_tax>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSalesTaxCountryCodeJurisdictionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sales_tax(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSalesTaxCountryCodeJurisdictionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sales_tax>[0],
  params2: Parameters<ReturnType<typeof client.sales_tax>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSalesTaxCountryCodeJurisdictionIdMutationOptions<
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

export function getDeleteSalesTaxCountryCodeJurisdictionIdMutationKey() {
  return ['sales_tax', '/sales_tax/{countryCode}/{jurisdictionId}', 'DELETE'] as const
}

export function getDeleteSalesTaxCountryCodeJurisdictionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sales_tax>[0],
  params2: Parameters<ReturnType<typeof client.sales_tax>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSalesTaxCountryCodeJurisdictionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sales_tax(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSalesTaxCountryCodeJurisdictionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sales_tax>[0],
  params2: Parameters<ReturnType<typeof client.sales_tax>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSalesTaxCountryCodeJurisdictionIdMutationOptions<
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

export function getSubscriptionQueryKey(options?: Parameters<typeof client.subscription.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscription', '/subscription', keyArgs] as const
}

export function getSubscriptionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.get>>['error'], null>,
>(options?: Parameters<typeof client.subscription.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionQueryKey>
  >({
    queryKey: getSubscriptionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.subscription.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSubscription<
  TData = Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscription.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSubscriptionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSubscription<
  TData = Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscription.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSubscriptionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
